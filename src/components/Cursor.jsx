import { useEffect, useRef } from 'react'

// A soft trailing cursor: a solid dot that tracks instantly and a
// ring that eases behind it, growing over anything marked [data-cursor].
export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    if (!fine.matches) return

    let mx = window.innerWidth / 2
    let my = window.innerHeight / 2
    let rx = mx
    let ry = my
    let raf

    const move = (e) => {
      mx = e.clientX
      my = e.clientY
      if (dot.current) {
        dot.current.style.transform = `translate(${mx - 3}px, ${my - 3}px)`
      }
    }

    const loop = () => {
      rx += (mx - rx) * 0.18
      ry += (my - ry) * 0.18
      if (ring.current) {
        ring.current.style.transform = `translate(${rx - 17}px, ${ry - 17}px)`
      }
      raf = requestAnimationFrame(loop)
    }

    const over = (e) => {
      if (e.target.closest('[data-cursor], a, button')) {
        ring.current?.classList.add('is-hover')
      }
    }
    const out = (e) => {
      if (e.target.closest('[data-cursor], a, button')) {
        ring.current?.classList.remove('is-hover')
      }
    }

    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', over)
    window.addEventListener('mouseout', out)
    loop()

    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
      window.removeEventListener('mouseout', out)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div ref={dot} className="cursor-dot" />
      <div ref={ring} className="cursor-ring" />
    </>
  )
}
