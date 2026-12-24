import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { videoFor } from '../lib/media.js'
import { lockScroll, unlockScroll } from '../lib/scroll.js'
import ArtImage from './ArtImage.jsx'

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

// Full view of one artwork. Accessible modal: traps focus, closes on Esc
// or backdrop click, returns focus to where you were, and freezes the
// page behind it. ← / → step through the pieces currently shown.
export default function Lightbox({ art, onClose, onPrev, onNext, onCommission, position }) {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const videoRef = useRef(null)
  const [paused, setPaused] = useState(false)
  const video = videoFor(art.slug)

  const togglePlay = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }

  // lock scroll + remember/restore focus — once per open, not per piece
  useEffect(() => {
    const previouslyFocused = document.activeElement
    lockScroll()
    closeRef.current?.focus()
    return () => {
      unlockScroll()
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus({ preventScroll: true })
    }
  }, [])

  const onKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowRight' && onNext) {
        onNext()
      } else if (e.key === 'ArrowLeft' && onPrev) {
        onPrev()
      } else if (e.key === 'Tab') {
        const items = [...dialogRef.current.querySelectorAll(FOCUSABLE)]
        if (!items.length) return
        const first = items[0]
        const last = items[items.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    },
    [onClose, onNext, onPrev]
  )

  useEffect(() => {
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [onKeyDown])

  return (
    <motion.div
      className="lightbox"
      data-lenis-prevent
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="lightbox-title"
        className="lightbox__inner"
        initial={{ scale: 0.94, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.96, y: 10, opacity: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="lightbox__media" key={art.slug}>
          {video ? (
            <>
              {/* No native controls: once focused they swallow every key
                  (Esc, Tab) and break the dialog. Our own toggle instead. */}
              <video
                ref={videoRef}
                className="lightbox__vid"
                src={video.src}
                poster={video.poster}
                autoPlay
                muted
                loop
                playsInline
                tabIndex={-1}
                aria-label={`Video of ${art.title}`}
                onPlay={() => setPaused(false)}
                onPause={() => setPaused(true)}
              />
              <button
                type="button"
                className="lightbox__playpause"
                onClick={togglePlay}
                aria-label={paused ? 'Play video' : 'Pause video'}
              >
                {paused ? '▶' : '❚❚'}
              </button>
            </>
          ) : (
            <ArtImage art={art} className="lightbox__img" fit="contain" eager sizes="(max-width: 720px) 100vw, 560px" />
          )}
        </div>

        <div className="lightbox__info">
          <p className="eyebrow">
            {art.type} · {art.year}
          </p>
          <h3 id="lightbox-title" className="lightbox__title">
            {art.title}
          </h3>
          <p className="lightbox__medium">{art.medium}</p>
          <p className="lightbox__status">
            {art.sold ? 'This piece has found its home.' : 'Available — or order a similar one, made for you.'}
          </p>
          <button type="button" className="btn btn--solid" onClick={onCommission}>
            {art.sold ? 'Commission one like this' : 'Ask about this piece'}
          </button>

          {(onPrev || onNext) && (
            <div className="lightbox__nav">
              <button type="button" onClick={onPrev} disabled={!onPrev} aria-label="Previous artwork">
                ←
              </button>
              <span className="lightbox__count">{position}</span>
              <button type="button" onClick={onNext} disabled={!onNext} aria-label="Next artwork">
                →
              </button>
            </div>
          )}
        </div>

        <button ref={closeRef} type="button" className="lightbox__close" onClick={onClose} aria-label="Close">
          ✕
        </button>
      </motion.div>
    </motion.div>
  )
}
