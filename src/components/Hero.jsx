import { motion } from 'framer-motion'
import { site } from '../site.config.js'
import PaintTrail from './PaintTrail.jsx'
import Magnetic from './Magnetic.jsx'

// Words animate up one-by-one for a kinetic, gallery-poster feel.
const headline = ['Art', 'made', 'just', 'for', 'you.']

export default function Hero() {
  return (
    <section id="top" className="hero">
      <PaintTrail />

      <div className="wrap hero__inner">
        <motion.p
          className="eyebrow hero__eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Dog Portraits · Landscapes · Custom Orders Open
        </motion.p>

        <h1 className="hero__title">
          {headline.map((word, i) => (
            <span key={i} className="hero__word">
              <motion.span
                className="hero__word-inner"
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{
                  delay: 0.4 + i * 0.09,
                  duration: 0.95,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="hero__sub"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.9 }}
        >
          {site.tagline}
        </motion.p>

        {site.availability && (
          <motion.p
            className="hero__badge"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.15, duration: 0.7 }}
          >
            <span className="hero__badge-dot" />
            {site.availability}
          </motion.p>
        )}

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.25, duration: 0.8 }}
        >
          <Magnetic>
            <a href="#commission" className="btn btn--solid">
              Customize your order
            </a>
          </Magnetic>
          <Magnetic>
            <a href="#work" className="btn btn--ghost">
              View the gallery
            </a>
          </Magnetic>
        </motion.div>
      </div>

      <div className="hero__scroll">
        <span>Scroll</span>
        <span className="hero__scroll-line" />
      </div>
    </section>
  )
}
