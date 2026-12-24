import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { site } from '../site.config.js'
import Magnetic from './Magnetic.jsx'

const links = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Custom Order', href: '#commission' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      className={`nav ${scrolled ? 'nav--scrolled' : ''}`}
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="wrap nav__inner">
        <a href="#top" className="nav__brand">
          {site.brandName}
        </a>
        <nav className="nav__links">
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
      </div>
      {/* thin paint-stroke progress bar along the top */}
      <motion.div className="nav__progress" style={{ scaleX: progress }} />
    </motion.header>
  )
}
