// ─────────────────────────────────────────────────────────────
//  Turns an artwork slug into ready-to-render image/video sources.
//  Sizes + blur placeholders come from src/data/media.json, which
//  `npm run media` generates from media/originals/.
// ─────────────────────────────────────────────────────────────
import manifest from '../data/media.json'

const BASE = '/artworks/'

export function imageFor(slug) {
  const m = manifest[slug]
  if (!m) return null

  // Photographed piece: responsive WebP + a JPEG fallback.
  if (m.width) {
    return {
      src: `${BASE}${slug}.jpg`,
      srcSet: `${BASE}${slug}-800.webp 800w, ${BASE}${slug}-1600.webp 1600w`,
      width: m.width,
      height: m.height,
      lqip: m.lqip,
    }
  }
  // Video-only piece: use the frame grabbed from the clip.
  if (m.video) {
    return {
      src: `${BASE}${slug}-poster.webp`,
      srcSet: null,
      width: m.videoWidth,
      height: m.videoHeight,
      lqip: null,
    }
  }
  return null
}

export function videoFor(slug) {
  const m = manifest[slug]
  if (!m?.video) return null
  return { src: `${BASE}${slug}.mp4`, poster: `${BASE}${slug}-poster.webp` }
}

/** Absolute URL of a social-share image for a piece. */
export function shareImageFor(slug) {
  const m = manifest[slug]
  return m?.width ? `${BASE}${slug}.jpg` : `${BASE}${slug}-poster.webp`
}
