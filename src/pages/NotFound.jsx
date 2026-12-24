import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { site } from '../site.config.js'

export default function NotFound() {
  useEffect(() => {
    document.title = `Page not found — ${site.brandName}`
    // keep this page out of search results
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex'
    document.head.appendChild(meta)
    return () => meta.remove()
  }, [])

  return (
    <main className="notfound">
      <p className="eyebrow">404</p>
      <h1 className="notfound__title">This canvas is blank.</h1>
      <p className="notfound__sub">The page you’re looking for doesn’t exist — but the gallery does.</p>
      <Link to="/" className="btn btn--solid">
        Back to the gallery
      </Link>
    </main>
  )
}
