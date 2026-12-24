import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { site } from '../site.config.js'

// Cinematic intro: brand name draws in over a dark curtain,
// then the whole thing sweeps up to unveil the site.
export default function Preloader() {
  const [done, setDone] = useState(false)

  useEffect(() => {
    // lock scrolling during the intro
    document.body.style.overflow = 'hidden'
    const t = setTimeout(() => {
      setDone(true)
      document.body.style.overflow = ''
    }, 2100)
    return () => {
      clearTimeout(t)
      document.body.style.overflow = ''
    }
  }, [])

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
