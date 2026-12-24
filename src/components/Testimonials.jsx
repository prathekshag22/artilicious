import { site } from '../site.config.js'
import Reveal from './Reveal.jsx'

// Social proof — kind words from the people behind the 50+ orders.
export default function Testimonials() {
  if (!site.testimonials?.length) return null
  return (
    <section className="section words">
      <div className="wrap">
        <Reveal>
          <div className="section__head">
            <div>
              <p className="eyebrow">Kind Words</p>
              <h2 className="section__title">From their homes</h2>
            </div>
          </div>
        </Reveal>
        <div className="words__grid">
          {site.testimonials.map((t, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <figure className="words__card">
                <span className="words__mark">”</span>
                <blockquote>{t.quote}</blockquote>
                <figcaption>
                  <strong>{t.name}</strong>
                  <span>{t.piece}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
