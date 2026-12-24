import { useState } from 'react'
import { imageFor } from '../lib/media.js'
import { placeholderGradient } from '../data/artworks.js'
import { site } from '../site.config.js'

// A real <img> (not a CSS background) so the art is lazy-loaded,
// responsive, has alt text for screen readers + Google Images, and
// reserves its space before loading (no layout jump).
export default function ArtImage({ art, sizes, className = '', fit = 'cover', eager = false }) {
  const img = imageFor(art.slug)
  const [loaded, setLoaded] = useState(false)

  if (!img) {
    return <div className={className} style={{ background: placeholderGradient(art.id) }} aria-hidden="true" />
  }

  return (
    <img
      className={`${className} art-img`}
      src={img.src}
      srcSet={img.srcSet || undefined}
      sizes={img.srcSet ? sizes : undefined}
      width={img.width}
      height={img.height}
      alt={art.alt || `${art.title} — ${art.medium}, by ${site.artistName}`}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchpriority={eager ? 'high' : undefined}
      onLoad={() => setLoaded(true)}
      style={{
        objectFit: fit,
        backgroundImage: img.lqip && !loaded ? `url(${img.lqip})` : undefined,
      }}
    />
  )
}
