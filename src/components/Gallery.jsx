import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { artworks } from '../data/artworks.js'
import { site } from '../site.config.js'
import { scrollToEl } from '../lib/scroll.js'
import ArtworkCard from './ArtworkCard.jsx'
import Lightbox from './Lightbox.jsx'
import Reveal from './Reveal.jsx'

const filters = [
  { key: 'all', label: 'All work' },
  { key: 'painting', label: 'Paintings' },
  { key: 'sketch', label: 'Sketches' },
]

// Matches the grid: 3 columns → 2 at 900px → 1 at 560px.
const SIZES = '(max-width: 560px) 100vw, (max-width: 900px) 50vw, 400px'
const SIZES_WIDE = '(max-width: 560px) 100vw, (max-width: 900px) 100vw, 800px'

export default function Gallery() {
  const [filter, setFilter] = useState('all')
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const location = useLocation()

  const shown = useMemo(
    () => (filter === 'all' ? artworks : artworks.filter((a) => a.type === filter)),
    [filter]
  )

  // The open piece lives in the URL (?art=<slug>) so it can be shared.
  const slug = params.get('art')
  const active = slug ? artworks.find((a) => a.slug === slug) : null
  const idx = active ? shown.findIndex((a) => a.slug === active.slug) : -1

  // Arrived from a shared link → bring the gallery into view underneath.
  useEffect(() => {
    if (active && !location.state?.fromGallery) {
      document.getElementById('work')?.scrollIntoView()
    }
    // only on first load
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    document.title = active ? `${active.title} — ${site.brandName}` : `${site.brandName} — Original Paintings & Sketches`
  }, [active])

  const close = () => {
    // Opened from a card → step back in history (so Back/forward feel natural).
    // Opened from a shared link → just drop the param.
    if (location.state?.fromGallery) navigate(-1)
    else setParams({}, { replace: true, preventScrollReset: true })
  }

  const go = (to) =>
    setParams({ art: to.slug }, { replace: true, state: location.state, preventScrollReset: true })

  const commission = () => {
    const piece = active
    close()
    window.dispatchEvent(new CustomEvent('commission:prefill', { detail: piece }))
    // wait for the lightbox exit animation to release the scroll lock
    setTimeout(() => {
      const el = document.getElementById('commission')
      if (el) scrollToEl(el)
    }, 550)
  }

  return (
    <section id="work" className="section gallery">
      <div className="wrap">
        <Reveal>
          <div className="section__head">
            <div>
              <p className="eyebrow">Selected Work</p>
              <h2 className="section__title">The gallery</h2>
            </div>
            <div className="gallery__filters" role="group" aria-label="Filter artwork">
              {filters.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  className={`chip ${filter === f.key ? 'chip--on' : ''}`}
                  aria-pressed={filter === f.key}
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
                <ArtworkCard art={art} sizes={art.featured ? SIZES_WIDE : SIZES} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {active && (
          <Lightbox
            key="lightbox"
            art={active}
            onClose={close}
            onCommission={commission}
            onPrev={idx > 0 ? () => go(shown[idx - 1]) : null}
            onNext={idx >= 0 && idx < shown.length - 1 ? () => go(shown[idx + 1]) : null}
            position={idx >= 0 ? `${idx + 1} / ${shown.length}` : ''}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
