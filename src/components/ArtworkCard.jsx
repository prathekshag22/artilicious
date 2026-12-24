import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { videoFor } from '../lib/media.js'
import ArtImage from './ArtImage.jsx'

const MotionLink = motion.create(Link)

// A single gallery card that tilts in 3D toward the cursor.
// It's a real link (?art=<slug>), so each piece can be shared and the
// browser's Back button closes the big view. Clips play on hover only,
// and aren't downloaded until the first hover (phones never fetch them).
export default function ArtworkCard({ art, sizes }) {
  const ref = useRef(null)
  const videoRef = useRef(null)
  const [wantVideo, setWantVideo] = useState(false)
  const video = videoFor(art.slug)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)

  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 150, damping: 15 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 150, damping: 15 })

  const handleMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const handleEnter = () => {
    if (!video) return
    setWantVideo(true)
    const v = videoRef.current
    if (v) {
      v.currentTime = 0
      v.play().catch(() => {})
    }
  }
  const handleLeave = () => {
    mx.set(0)
    my.set(0)
    videoRef.current?.pause()
  }

  return (
    <MotionLink
      ref={ref}
      to={`?art=${art.slug}`}
      state={{ fromGallery: true }}
      preventScrollReset
      className={`card ${art.featured ? 'card--tall' : ''}`}
      data-cursor
      onMouseMove={handleMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      whileHover={{ scale: 1.015 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
    >
      <div className="card__frame">
        <ArtImage art={art} className="card__img" sizes={sizes} />
        {video && wantVideo && (
          <video
            ref={videoRef}
            className="card__vid"
            src={video.src}
            muted
            loop
            playsInline
            autoPlay
            preload="auto"
            aria-hidden="true"
          />
        )}
        {video && (
          <span className="card__play" aria-hidden="true">
            ▶
          </span>
        )}
        {art.sold && <span className="card__tag">Sold</span>}
        <span className="card__view" aria-hidden="true">
          View
        </span>
      </div>
      <div className="card__meta">
        <div className="card__meta-left">
          <h3 className="card__title">{art.title}</h3>
          <p className="card__medium">{art.medium}</p>
        </div>
        <span className="card__type">{art.type}</span>
      </div>
    </MotionLink>
  )
}
