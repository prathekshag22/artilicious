import { useEffect } from 'react'
import Lenis from 'lenis'
import { registerLenis, scrollToEl } from '../lib/scroll.js'

// Buttery inertia scrolling (the feel of modern award-winning sites).
// Skipped automatically for users who prefer reduced motion.
export default function SmoothScroll() {
  useEffect(() => {
    // glide to in-page anchors instead of jumping (works with or without Lenis)
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a || a.getAttribute('href') === '#') return
      const target = document.querySelector(a.getAttribute('href'))
      if (!target) return
      e.preventDefault()
      scrollToEl(target)
    }
    document.addEventListener('click', onClick)

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return () => document.removeEventListener('click', onClick)
    }

    const lenis = new Lenis({ duration: 1.15, smoothWheel: true })
    registerLenis(lenis)

    let raf
    const loop = (time) => {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      document.removeEventListener('click', onClick)
      cancelAnimationFrame(raf)
      registerLenis(null)
      lenis.destroy()
    }
  }, [])

  return null
}
