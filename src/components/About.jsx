import { motion } from 'framer-motion'
import { site } from '../site.config.js'
import Reveal from './Reveal.jsx'
import CountUp from './CountUp.jsx'
import ArtImage from './ArtImage.jsx'

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="wrap about__grid">
        <div className="about__text">
          <Reveal>
            <p className="eyebrow">The Artist — {site.artistName || 'Me'}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="about__title">
              Every piece begins<br />with a story.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="about__body">{site.about}</p>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="about__sign signature">— {site.artistName || 'Me'}</p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="about__stats">
              {site.stats.map((s) => (
                <div key={s.label} className="stat">
                  <span className="stat__value">
                    <CountUp value={s.value} />
                  </span>
                  <span className="stat__label">{s.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="about__aside">
          <motion.div
            className="about__portrait"
            initial={{ clipPath: 'inset(12% 0 12% 0)' }}
            whileInView={{ clipPath: 'inset(0% 0 0% 0)' }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <ArtImage
              art={{
                id: 'studio',
                slug: 'studio',
                alt: `${site.artistName} at work in the studio`,
              }}
              className="about__portrait-fill"
              sizes="(max-width: 820px) 100vw, 480px"
            />
          </motion.div>
        </Reveal>
      </div>
    </section>
  )
}
