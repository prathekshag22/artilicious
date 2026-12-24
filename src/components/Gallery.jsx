import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { artworks, placeholderGradient } from '../data/artworks.js'
import ArtworkCard from './ArtworkCard.jsx'
import Reveal from './Reveal.jsx'

const filters = [
  { key: 'all', label: 'All work' },
  { key: 'painting', label: 'Paintings' },
  { key: 'sketch', label: 'Sketches' },
]

export default function Gallery() {
  const [filter, setFilter] = useState('all')
  const [active, setActive] = useState(null) // artwork open in the lightbox

  const shown = useMemo(
    () => (filter === 'all' ? artworks : artworks.filter((a) => a.type === filter)),
    [filter]
  )

  return (
    <section id="work" className="section gallery">
      <div className="wrap">
        <Reveal>
          <div className="section__head">
            <div>
              <p className="eyebrow">Selected Work</p>
              <h2 className="section__title">The gallery</h2>
            </div>
            <div className="gallery__filters">
              {filters.map((f) => (
                <button
                  key={f.key}
                  className={`chip ${filter === f.key ? 'chip--on' : ''}`}
                  onClick={() => setFilter(f.key)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <motion.div layout className="gallery__grid">
          <AnimatePresence mode="popLayout">
            {shown.map((art) => (
              <motion.div
                key={art.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className={art.featured ? 'gallery__cell gallery__cell--wide' : 'gallery__cell'}
              >
                <ArtworkCard art={art} onOpen={setActive} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              className="lightbox__inner"
              initial={{ scale: 0.92, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 10, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              {active.video ? (
                <video
                  className="lightbox__img lightbox__vid"
                  src={active.video}
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                />
              ) : (
                <div
                  className="lightbox__img"
                  style={{
                    background: active.image ? undefined : placeholderGradient(active.id),
                    backgroundImage: active.image ? `url(${active.image})` : undefined,
                  }}
                />
              )}
              <div className="lightbox__info">
                <p className="eyebrow">
                  {active.type} · {active.year}
                </p>
                <h3 className="lightbox__title">{active.title}</h3>
                <p className="lightbox__medium">{active.medium}</p>
                <p className="lightbox__status">
                  {active.sold ? 'This piece has found its home.' : 'Available — or order a similar one, made for you.'}
                </p>
                <a href="#commission" className="btn btn--solid" onClick={() => setActive(null)}>
                  Customize one like this
                </a>
              </div>
              <button className="lightbox__close" onClick={() => setActive(null)} aria-label="Close">
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
