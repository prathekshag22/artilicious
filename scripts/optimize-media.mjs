// ─────────────────────────────────────────────────────────────
//  Media pipeline — turns full-size originals into web-ready files.
//
//    media/originals/*.jpg|png|mp4   (source, NOT served)
//      → public/artworks/<slug>-800.webp, <slug>-1600.webp, <slug>.jpg
//      → public/artworks/<slug>.mp4 (+ <slug>-poster.webp for video-only work)
//      → src/data/media.json  (width, height, blur placeholder per slug)
//
//  Run after adding or replacing artwork:   npm run media
//  Skips anything already up to date, so re-running is cheap.
//
//  Video needs ffmpeg. Install it once, locally (not saved to package.json
//  so Vercel builds don't download a 70 MB binary):
//    npm install --no-save ffmpeg-static
// ─────────────────────────────────────────────────────────────

import { readdir, stat, mkdir, readFile, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SRC = path.join(ROOT, 'media', 'originals')
const OUT = path.join(ROOT, 'public', 'artworks')
const MANIFEST = path.join(ROOT, 'src', 'data', 'media.json')

const WIDTHS = [800, 1600]
// The piece used for link previews (WhatsApp, Instagram, iMessage…), 1200×630.
const SHARE_SOURCE = 'smiling-golden'
const IMG = /\.(jpe?g|png|webp|tiff?)$/i
const VID = /\.(mp4|mov|m4v|webm)$/i

async function newer(src, out) {
  if (!existsSync(out)) return true
  const [a, b] = await Promise.all([stat(src), stat(out)])
  return a.mtimeMs > b.mtimeMs
}

async function processImage(file, slug, manifest) {
  const src = path.join(SRC, file)
  // .rotate() applies EXIF orientation — phone photos are often stored sideways.
  const base = () => sharp(src).rotate()
  const meta = await base().metadata()
  const portrait = (meta.orientation ?? 1) >= 5
  const w = portrait ? meta.height : meta.width
  const h = portrait ? meta.width : meta.height

  const jobs = []
  for (const width of WIDTHS) {
    const out = path.join(OUT, `${slug}-${width}.webp`)
    if (await newer(src, out))
      jobs.push(base().resize({ width, withoutEnlargement: true }).webp({ quality: width <= 800 ? 70 : 74, effort: 6, smartSubsample: true }).toFile(out))
  }
  const jpg = path.join(OUT, `${slug}.jpg`)
  if (await newer(src, jpg))
    jobs.push(
      base()
        .resize({ width: 1600, withoutEnlargement: true })
        .jpeg({ quality: 80, mozjpeg: true, progressive: true })
        .toFile(jpg)
    )
  await Promise.all(jobs)

  // 16px-wide blurred thumbnail, inlined as the card background while the real image loads.
  const tiny = await base().resize({ width: 16 }).webp({ quality: 40 }).toBuffer()
  manifest[slug] = {
    ...manifest[slug],
    width: w,
    height: h,
    lqip: `data:image/webp;base64,${tiny.toString('base64')}`,
  }
  return jobs.length
}

async function processVideo(file, slug, manifest, ffmpeg) {
  const src = path.join(SRC, file)
  const out = path.join(OUT, `${slug}.mp4`)
  const poster = path.join(OUT, `${slug}-poster.webp`)
  let work = 0

  if (await newer(src, out)) {
    // H.264 for universal playback, long side ≤ 960px (cards are ~400px wide), no audio (clips play muted),
    // faststart so it begins playing before fully downloaded.
    const r = spawnSync(
      ffmpeg,
      [
        '-y', '-loglevel', 'error', '-i', src,
        '-vf', "scale='if(gt(iw,ih),min(960,iw),-2)':'if(gt(iw,ih),-2,min(960,ih))'",
        '-c:v', 'libx264', '-preset', 'slow', '-crf', '30', '-profile:v', 'main', '-pix_fmt', 'yuv420p',
        '-an', '-movflags', '+faststart', out,
      ],
      { stdio: 'inherit' }
    )
    if (r.status !== 0) throw new Error(`ffmpeg failed on ${file}`)
    work++
  }

  if (await newer(src, poster)) {
    const r = spawnSync(ffmpeg, ['-y', '-loglevel', 'error', '-ss', '0.5', '-i', src, '-frames:v', '1', '-f', 'image2pipe', '-c:v', 'png', '-'], {
      maxBuffer: 64 * 1024 * 1024,
    })
    if (r.status !== 0) throw new Error(`poster grab failed on ${file}`)
    await sharp(r.stdout).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 75 }).toFile(poster)
    work++
  }

  const pm = await sharp(poster).metadata()
  manifest[slug] = { ...manifest[slug], video: true, videoWidth: pm.width, videoHeight: pm.height }
  return work
}

async function main() {
  await mkdir(OUT, { recursive: true })
  const manifest = existsSync(MANIFEST) ? JSON.parse(await readFile(MANIFEST, 'utf8')) : {}

  let ffmpeg = null
  try {
    ffmpeg = (await import('ffmpeg-static')).default
  } catch {
    /* optional */
  }

  const files = (await readdir(SRC)).sort()
  let written = 0
  let skippedVideo = 0

  for (const file of files) {
    const slug = path.parse(file).name.toLowerCase()
    if (IMG.test(file)) {
      written += await processImage(file, slug, manifest)
    } else if (VID.test(file)) {
      if (!ffmpeg) {
        skippedVideo++
        continue
      }
      written += await processVideo(file, slug, manifest, ffmpeg)
    }
    process.stdout.write('.')
  }

  const shareSrc = files.find((f) => path.parse(f).name.toLowerCase() === SHARE_SOURCE && IMG.test(f))
  const shareOut = path.join(ROOT, 'public', 'og.jpg')
  if (shareSrc && (await newer(path.join(SRC, shareSrc), shareOut))) {
    await sharp(path.join(SRC, shareSrc))
      .rotate()
      .resize(1200, 630, { fit: 'cover', position: sharp.strategy.attention })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(shareOut)
    written++
  }

  // stable key order keeps diffs readable
  const sorted = Object.fromEntries(Object.keys(manifest).sort().map((k) => [k, manifest[k]]))
  await writeFile(MANIFEST, JSON.stringify(sorted, null, 2) + '\n')

  console.log(`\n✓ ${files.length} originals checked, ${written} files written → public/artworks`)
  if (skippedVideo)
    console.log(`! ${skippedVideo} videos skipped — run:  npm install --no-save ffmpeg-static`)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
