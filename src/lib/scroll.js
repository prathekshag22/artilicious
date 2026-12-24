// One place to freeze page scrolling (lightbox, mobile menu, preloader).
// Handles both native scroll and the Lenis smooth-scroll instance, and
// counts nested locks so two overlays can't unlock each other early.

let lenis = null
let locks = 0

export function registerLenis(instance) {
  lenis = instance
}

export function lockScroll() {
  if (locks++ === 0) {
    document.documentElement.style.overflow = 'hidden'
    lenis?.stop()
  }
}

export function unlockScroll() {
  if (locks === 0) return
  if (--locks === 0) {
    document.documentElement.style.overflow = ''
    lenis?.start()
  }
}

export function scrollToEl(el, offset = -70) {
  if (lenis) lenis.scrollTo(el, { offset })
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior: 'smooth' })
}
