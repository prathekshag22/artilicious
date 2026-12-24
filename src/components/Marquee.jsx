const items = [
  'Dog portraits',
  'Oil on canvas',
  'Landscapes',
  'Charcoal sketches',
  'Glass paintings',
  'Skies & seas',
  'Acrylic paintings',
  'Memories',
  'Gifts that last',
  'Sold to loving homes',
  'Made from your photos',
]

export default function Marquee() {
  // Doubled so the loop is seamless.
  const row = [...items, ...items]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {row.map((it, i) => (
          <span key={i} className="marquee__item">
            {it}
            <span className="marquee__dot">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
