import { useEffect, useRef } from 'react'

// The cursor leaves soft, fading brush strokes across the hero —
// as if the visitor is painting on the page. Pure canvas, very light.
const COLORS = ['#b25c3b', '#8a9a7b', '#7e8aa2', '#c9a15e']

export default function PaintTrail() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!fine.matches || reduced.matches) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const parent = canvas.parentElement

    let strokes = [] // {x, y, r, color, life}
    let last = null
    let colorIdx = 0
    let raf

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = parent.offsetWidth * dpr
      canvas.height = parent.offsetHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      // space the daubs out so it reads as a brush stroke, not a line
      if (last && Math.hypot(x - last.x, y - last.y) < 14) return
      // drift through the palette slowly
      if (Math.random() < 0.03) colorIdx = (colorIdx + 1) % COLORS.length
      strokes.push({
        x,
        y,
        r: 5 + Math.random() * 14,
        color: COLORS[colorIdx],
        life: 1,
      })
      if (strokes.length > 90) strokes.shift()
      last = { x, y }
    }
    parent.addEventListener('mousemove', onMove)

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      strokes = strokes.filter((s) => s.life > 0.01)
      for (const s of strokes) {
        s.life *= 0.965 // slow fade, like drying paint
        ctx.globalAlpha = s.life * 0.35
        ctx.fillStyle = s.color
        ctx.beginPath()
        ctx.ellipse(s.x, s.y, s.r * (1.6 - s.life * 0.5), s.r, 0.5, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
      raf = requestAnimationFrame(loop)
    }
    loop()

    return () => {
      window.removeEventListener('resize', resize)
      parent.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return <canvas ref={canvasRef} className="paint-trail" aria-hidden="true" />
}
