import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { site } from '../site.config.js'
import { lockScroll, scrollToEl, unlockScroll } from '../lib/scroll.js'
import Magnetic from './Magnetic.jsx'

const links = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Custom Order', href: '#commission' },
  { label: 'FAQ', href: '#faq' },
]

const ease = [0.22, 1, 0.36, 1]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [showBar, setShowBar] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Mobile sticky order bar: visible once the hero is gone, hidden while
  // the order form or footer is on screen (no point repeating the CTA there).
  useEffect(() => {
    const hero = document.getElementById('top')
    const targets = ['commission', 'contact'].map((id) => document.getElementById(id)).filter(Boolean)
    if (!hero) return
    let pastHero = false
    const atForm = new Set()
    const update = () => setShowBar(pastHero && atForm.size === 0)

    const heroIo = new IntersectionObserver(([e]) => {
      pastHero = !e.isIntersecting
      update()
    })
    const formIo = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? atForm.add(e.target) : atForm.delete(e.target)))
      update()
    })
    heroIo.observe(hero)
    targets.forEach((t) => formIo.observe(t))
    return () => {
      heroIo.disconnect()
      formIo.disconnect()
    }
  }, [])

  // Menu: freeze the page, close on Esc.
  useEffect(() => {
    if (!menuOpen) return
    lockScroll()
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    document.addEventListener('keydown', onKey)
    return () => {
      unlockScroll()
      document.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  // Close first so the scroll lock releases, then glide to the section.
  const go = (e) => {
    e.preventDefault()
    e.stopPropagation() // SmoothScroll would try (and fail) while the page is locked
    const target = document.querySelector(e.currentTarget.getAttribute('href'))
    setMenuOpen(false)
    setTimeout(() => target && scrollToEl(target), 60)
  }

  return (
    <>
      <motion.header
        className={`nav ${scrolled ? 'nav--scrolled' : ''} ${menuOpen ? 'nav--open' : ''}`}
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease }}
      >
        <div className="wrap nav__inner">
          <a href="#top" className="nav__brand">
            {site.brandName}
          </a>
          <nav className="nav__links" aria-label="Main">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="nav__link">
                {l.label}
              </a>
            ))}
          </nav>
          <Magnetic strength={0.25}>
            <a href="#commission" className="btn btn--solid nav__cta">
              Order a piece
            </a>
          </Magnetic>
          <button
            type="button"
            className="nav__burger"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span />
            <span />
          </button>
        </div>
        {/* thin paint-stroke progress bar along the top */}
        <motion.div className="nav__progress" style={{ scaleX: progress }} />
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease }}
          >
            <nav className="menu__links" aria-label="Mobile">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={go}
                  className="menu__link"
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease }}
                >
                  <span className="menu__num">0{i + 1}</span>
                  {l.label}
                </motion.a>
              ))}
            </nav>
            <motion.div
              className="menu__foot"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
            >
              {site.contact.instagram && (
                <a href={`https://instagram.com/${site.contact.instagram}`} target="_blank" rel="noreferrer">
                  Instagram ↗
                </a>
              )}
              {site.contact.email && <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showBar && !menuOpen && (
          <motion.div
            className="orderbar"
            initial={{ y: '120%' }}
            animate={{ y: 0 }}
            exit={{ y: '120%' }}
            transition={{ duration: 0.5, ease }}
          >
            <span className="orderbar__text">
              {site.availability || 'Custom orders open'}
            </span>
            <a href="#commission" className="btn btn--solid orderbar__cta">
              Order a piece
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
