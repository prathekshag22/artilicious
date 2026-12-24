import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

// Animates the number inside a stat ("50+" counts 0 → 50+) when scrolled
// into view. Non-numeric values are shown as-is.
export default function CountUp({ value }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const match = String(value).match(/^(\d+)(.*)$/)
  const target = match ? parseInt(match[1], 10) : null
  const suffix = match ? match[2] : ''
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView || target === null) return
    const t0 = performance.now()
    const dur = 1400
    let raf
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur)
      const eased = 1 - Math.pow(1 - p, 3) // ease-out
      setN(Math.round(eased * target))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, target])

  if (target === null) return <span ref={ref}>{value}</span>
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  )
}
