// ─────────────────────────────────────────────────────────────
//  YOUR GALLERY — every artwork shown on the site.
//
//  To add a piece:
//    1. Put the full-size photo (and/or .mp4 clip) in media/originals/,
//       named after the piece, e.g.  media/originals/bruno.jpg
//    2. Run  npm run media   (makes the small, fast web versions)
//    3. Add an entry below with  slug: 'bruno'
//
//  Each entry:
//   slug:     the file name without extension — links photo + video
//   type:     'painting' or 'sketch'  (used by the gallery filter)
//   sold:     true shows the "Sold" tag (your delivered commissions)
//   featured: true makes the card larger in the grid
//   alt:      (optional) describe the image for screen readers + Google
//
//  A piece's link is  yoursite.com/?art=<slug>  — share it anywhere.
// ─────────────────────────────────────────────────────────────

export const artworks = [
  {
    // your favourite — highlighted first, floats at the top of the page
    id: 'a1',
    slug: 'smiling-golden',
    title: 'The Smiling Golden',
    type: 'painting',
    medium: 'Oil on canvas',
    year: 2025,
    sold: false,
    featured: true,
  },
  {
    id: 'a2',
    slug: 'noble-shepherd',
    title: 'The Noble Shepherd',
    type: 'painting',
    medium: 'Oil on canvas',
    year: 2024,
    sold: true,
    featured: false,
  },
  {
    id: 'a3',
    slug: 'golden-full-circle',
    title: 'Golden, Full Circle',
    type: 'painting',
    medium: 'Oil on round canvas',
    year: 2024,
    sold: true,
    featured: false,
  },
  {
    id: 'a4',
    slug: 'blue-eyed-boy',
    title: 'Blue-Eyed Boy',
    type: 'painting',
    medium: 'Oil on canvas',
    year: 2024,
    sold: true,
    featured: false,
  },
  {
    id: 'a5',
    slug: 'snow-on-midnight-blue',
    title: 'Snow on Midnight Blue',
    type: 'painting',
    medium: 'Oil on round canvas',
    year: 2024,
    sold: true,
    featured: false,
  },
  {
    id: 'a6',
    slug: 'three-guardians',
    title: 'The Three Guardians',
    type: 'painting',
    medium: 'Oil on canvas',
    year: 2025,
    sold: true,
    featured: true, // wide card — fits the three-dog composition
  },
  {
    id: 'a7',
    slug: 'lab-and-butterflies',
    title: 'The Lab & the Butterflies',
    type: 'painting',
    medium: 'Acrylic & gold on canvas',
    year: 2025,
    sold: false,
    featured: false,
  },
  {
    id: 'a8',
    slug: 'sunset-over-still-water',
    title: 'Sunset Over Still Water',
    type: 'painting',
    medium: 'Acrylic on canvas',
    year: 2024,
    sold: false,
    featured: false,
  },
  {
    id: 'a9',
    slug: 'cranes-in-a-pastel-sky',
    title: 'Cranes in a Pastel Sky',
    type: 'painting',
    medium: 'Acrylic on canvas · A3',
    year: 2025,
    sold: false,
    featured: true, // wide card — fits the seascape
  },
  {
    id: 'a10',
    slug: 'copper-peaks',
    title: 'Copper Peaks',
    type: 'painting',
    medium: 'Acrylic on canvas · A3',
    year: 2025,
    sold: false,
    featured: false,
  },
  {
    id: 'a11',
    slug: 'krishna',
    title: 'Krishna',
    type: 'painting',
    medium: 'Acrylic on canvas · A3',
    year: 2025,
    sold: false,
    featured: false,
  },
  {
    id: 'a13',
    slug: 'marble-heart',
    title: 'Marble Heart',
    type: 'painting',
    medium: 'Acrylic pour on heart canvas',
    year: 2024,
    sold: false,
    featured: false,
  },
  {
    id: 'a14',
    slug: 'liquid-gold',
    title: 'Liquid Gold',
    type: 'painting',
    medium: 'Acrylic pour · detail',
    year: 2024,
    sold: false,
    featured: false,
  },
  {
    id: 'a15',
    slug: 'storm-in-a-circle',
    title: 'Storm in a Circle',
    type: 'painting',
    medium: 'Acrylic pour on round canvas',
    year: 2024,
    sold: false,
    featured: false,
  },
  {
    id: 'a19',
    slug: 'kakashi-on-glass',
    title: 'Kakashi, on Glass',
    type: 'painting',
    medium: 'Acrylic on glass',
    year: 2025,
    sold: false,
    featured: false,
  },
  {
    id: 'a20',
    slug: 'pour-in-motion',
    title: 'Pour in Motion',
    type: 'painting',
    medium: 'Acrylic pour · close-up film',
    year: 2024,
    sold: false,
    featured: false,
  },
  {
    id: 'a16',
    slug: 'study-in-charcoal',
    title: 'Study in Charcoal',
    type: 'sketch',
    medium: 'Charcoal on paper',
    year: 2024,
    sold: false,
    featured: false,
  },
  {
    id: 'a17',
    slug: 'from-the-sketchbook',
    title: 'From the Sketchbook',
    type: 'sketch',
    medium: 'Graphite on paper · retriever & eye studies',
    year: 2024,
    sold: false,
    featured: false,
  },
  {
    id: 'a18',
    slug: 'eye-digital-study',
    title: 'The Eye — Digital Study',
    type: 'sketch',
    medium: 'Digital sketch · iPad',
    year: 2025,
    sold: false,
    featured: false,
  },
]

// Deterministic, gallery-friendly gradient used when an artwork has no photo.
// (Keeps placeholders looking intentional instead of broken.)
export function placeholderGradient(id) {
  const palettes = [
    ['#c98a5e', '#7d4a3a'],
    ['#8a9a7b', '#43503c'],
    ['#b56b73', '#5e2f3c'],
    ['#7e8aa2', '#3a4256'],
    ['#c9a15e', '#7a5a2e'],
    ['#6f8a86', '#33474a'],
  ]
  let sum = 0
  for (let i = 0; i < id.length; i++) sum += id.charCodeAt(i)
  const [a, b] = palettes[sum % palettes.length]
  const angle = (sum * 47) % 360
  return `linear-gradient(${angle}deg, ${a}, ${b})`
}
