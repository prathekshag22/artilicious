import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// Writes robots.txt + sitemap.xml into the build, using VITE_SITE_URL,
// so they always point at whichever domain the site is deployed on.
function seoFiles(siteUrl) {
  const base = siteUrl.replace(/\/$/, '')
  return {
    name: 'artilicious-seo-files',
    apply: 'build',
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10)
      // Per-artwork pages join the sitemap once they're real server-rendered
      // routes (Next.js phase). Until then every URL canonicalises to the home page.
      const urls = [`${base}/`]
      const sitemap =
        `<?xml version="1.0" encoding="UTF-8"?>\n` +
        `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
        urls.map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join('\n') +
        `\n</urlset>\n`
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap })
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${base}/sitemap.xml\n`,
      })
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), seoFiles(env.VITE_SITE_URL || 'http://localhost:5173')],
  }
})
