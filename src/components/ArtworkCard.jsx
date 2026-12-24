import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { placeholderGradient } from '../data/artworks.js'

// A single gallery card that tilts in 3D toward the cursor.
// If the artwork has a video clip, it plays while hovering.
export default function ArtworkCard({ art, onOpen }) {
  const ref = useRef(null)
  const videoRef = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)

  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), {
    stiffness: 150,
    damping: 15,
  })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), {
    stiffness: 150,
    damping: 15,
  })

  const handleMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const handleEnter = () => {
    // start the clip from the beginning on each hover
    if (videoRef.current) {
      videoRef.current.currentTime = 0
      videoRef.current.play().catch(() => {})
    }
  }
  const handleLeave = () => {
    mx.set(0)
    my.set(0)
    videoRef.current?.pause()
  }

  return (
    <motion.button
      ref={ref}
      className={`card ${art.featured ? 'card--tall' : ''}`}
      data-cursor
      onMouseMove={handleMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onClick={() => onOpen(art)}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      whileHover={{ scale: 1.015 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
    >
      <div className="card__frame">
        <div
          className="card__img"
          style={{
            background: art.image ? undefined : placeholderGradient(art.id),
            backgroundImage: art.image ? `url(${art.image})` : undefined,
          }}
        />
        {art.video && (
          <video
            ref={videoRef}
            className="card__vid"
            src={art.video}
            muted
            loop
            playsInline
            preload="metadata"
          />
        )}
        {art.video && <span className="card__play">▶</span>}
        {art.sold && <span className="card__tag">Sold</span>}
        <span className="card__view">View</span>
      </div>
      <div className="card__meta">
        <div className="card__meta-left">
          <h3 className="card__title">{art.title}</h3>
          <p className="card__medium">{art.medium}</p>
        </div>
        <span className="card__type">{art.type}</span>
      </div>
    </motion.button>
  )
}
