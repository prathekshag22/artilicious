import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { site } from '../site.config.js'
import { lockScroll, unlockScroll } from '../lib/scroll.js'

// Cinematic intro: brand name draws in over a dark curtain,
// then the whole thing sweeps up to unveil the site.
const SEEN_KEY = 'artilicious.intro.seen'

// Play the intro only on the first visit of a session — not on reloads,
// not for people arriving on a shared artwork link, not with reduced motion.
function shouldPlay() {
  try {
    if (sessionStorage.getItem(SEEN_KEY)) return false
    if (new URLSearchParams(window.location.search).has('art')) return false
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    return true
  } catch {
    return false
  }
}

export default function Preloader() {
  const [done, setDone] = useState(() => !shouldPlay())

  useEffect(() => {
    if (done) return
    sessionStorage.setItem(SEEN_KEY, '1')
    lockScroll()
    const t = setTimeout(() => setDone(true), 2100)
    return () => {
      clearTimeout(t)
      unlockScroll()
    }
    // run once on mount; `done` flipping true triggers the cleanup above
  }, [done])

  const letters = site.brandName.split('')

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="preloader"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="preloader__word" aria-label={site.brandName}>
            {letters.map((ch, i) => (
              <motion.span
                key={i}
                initial={{ y: '110%', rotate: 6 }}
                animate={{ y: 0, rotate: 0 }}
                transition={{
                  delay: 0.15 + i * 0.045,
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {ch}
              </motion.span>
            ))}
          </div>
          <motion.div
            className="preloader__line"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.5, duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.p
            className="preloader__tag"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
          >
            paintings · sketches · custom orders
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
