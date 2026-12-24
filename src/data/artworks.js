// ─────────────────────────────────────────────────────────────
//  YOUR GALLERY — every artwork shown on the site.
//
//  Each entry:
//   image:    path to the photo in /public/artworks/
//   video:    (optional) short clip — plays on hover + in the big view
//   type:     'painting' or 'sketch'  (used by the gallery filter)
//   sold:     true shows the "Sold" tag (your delivered commissions)
//   featured: true makes the card larger in the grid
//
//  The first 4 entries also float behind the big headline at the top.
//  Feel free to correct titles, years and mediums — they're my best
//  guesses from your photos.
// ─────────────────────────────────────────────────────────────

export const artworks = [
  {
    // your favourite — highlighted first, floats at the top of the page
    id: 'a1',
    title: 'The Smiling Golden',
    type: 'painting',
    medium: 'Oil on canvas',
    year: 2025,
    image: '/artworks/dog_portrait_myfav_should_be_highlighted_on_top_or_somewhere.jpeg',
    video: '/artworks/smiling_golden_reveal.mp4',
    sold: false,
    featured: true,
  },
  {
    id: 'a2',
    title: 'The Noble Shepherd',
    type: 'painting',
    medium: 'Oil on canvas',
    year: 2024,
    image: '/artworks/dog_protrait_1_sold.jpg',
    video: '/artworks/noble_shepherd_reveal.mp4',
    sold: true,
    featured: false,
  },
  {
    id: 'a3',
    title: 'Golden, Full Circle',
    type: 'painting',
    medium: 'Oil on round canvas',
    year: 2024,
    image: '/artworks/dog_portrait_2_sold.jpg',
    video: '/artworks/golden_round_reveal.mp4',
    sold: true,
    featured: false,
  },
  {
    id: 'a4',
    title: 'Blue-Eyed Boy',
    type: 'painting',
    medium: 'Oil on canvas',
    year: 2024,
    image: '/artworks/dog_protrait_3_sold.jpg',
    sold: true,
    featured: false,
  },
  {
    id: 'a5',
    title: 'Snow on Midnight Blue',
    type: 'painting',
    medium: 'Oil on round canvas',
    year: 2024,
    image: '/artworks/dog-portrai_4_sold.jpg',
    sold: true,
    featured: false,
  },
  {
    id: 'a6',
    title: 'The Three Guardians',
    type: 'painting',
    medium: 'Oil on canvas',
    year: 2025,
    image: '/artworks/dog_protrait_5_sold.jpg',
    sold: true,
    featured: true, // wide card — fits the three-dog composition
  },
  {
    id: 'a7',
    title: 'The Lab & the Butterflies',
    type: 'painting',
    medium: 'Acrylic & gold on canvas',
    year: 2025,
    image: '/artworks/dog_portrait_6.jpg',
    sold: false,
    featured: false,
  },
  {
    id: 'a8',
    title: 'Sunset Over Still Water',
    type: 'painting',
    medium: 'Acrylic on canvas',
    year: 2024,
    image: '/artworks/landscape_1.jpg',
    video: '/artworks/sunset_water_reveal.mp4',
    sold: false,
    featured: false,
  },
  {
    id: 'a9',
    title: 'Cranes in a Pastel Sky',
    type: 'painting',
    medium: 'Acrylic on canvas · A3',
    year: 2025,
    image: '/artworks/landscape_A3_size.JPG',
    sold: false,
    featured: true, // wide card — fits the seascape
  },
  {
    id: 'a10',
    title: 'Copper Peaks',
    type: 'painting',
    medium: 'Acrylic on canvas · A3',
    year: 2025,
    image: '/artworks/landscape_A3_size_2.JPG',
    sold: false,
    featured: false,
  },
  {
    id: 'a11',
    title: 'Krishna',
    type: 'painting',
    medium: 'Acrylic on canvas · A3',
    year: 2025,
    image: '/artworks/A3_Size_Krishna_painting_acrylic.JPG',
    video: '/artworks/krishna_reveal.mp4',
    sold: false,
    featured: false,
  },
  {
    id: 'a13',
    title: 'Marble Heart',
    type: 'painting',
    medium: 'Acrylic pour on heart canvas',
    year: 2024,
    image: '/artworks/acrylic_pouring_art_1.JPG',
    sold: false,
    featured: false,
  },
  {
    id: 'a14',
    title: 'Liquid Gold',
    type: 'painting',
    medium: 'Acrylic pour · detail',
    year: 2024,
    image: '/artworks/acrylic_pourin_art_2.jpeg',
    video: '/artworks/liquid_gold_flow.mp4',
    sold: false,
    featured: false,
  },
  {
    id: 'a15',
    title: 'Storm in a Circle',
    type: 'painting',
    medium: 'Acrylic pour on round canvas',
    year: 2024,
    image: '/artworks/acrylic_poring_art_3_hanged_on_wall.jpg',
    video: '/artworks/storm_circle_wall.mp4',
    sold: false,
    featured: false,
  },
  {
    id: 'a19',
    title: 'Kakashi, on Glass',
    type: 'painting',
    medium: 'Acrylic on glass',
    year: 2025,
    image: '/artworks/glass_painting.jpg',
    video: '/artworks/kakashi_glass_reveal.mp4',
    sold: false,
    featured: false,
  },
  {
    id: 'a20',
    title: 'Pour in Motion',
    type: 'painting',
    medium: 'Acrylic pour · close-up film',
    year: 2024,
    image: '',
    video: '/artworks/pour_in_motion.mp4',
    sold: false,
    featured: false,
  },
  {
    id: 'a16',
    title: 'Study in Charcoal',
    type: 'sketch',
    medium: 'Charcoal on paper',
    year: 2024,
    image: '/artworks/pencil_sketch.JPG',
    video: '/artworks/charcoal_study_process.mp4',
    sold: false,
    featured: false,
  },
  {
    id: 'a17',
    title: 'From the Sketchbook',
    type: 'sketch',
    medium: 'Graphite on paper · retriever & eye studies',
    year: 2024,
    image: '/artworks/pencil_sketc_2.JPG',
    sold: false,
    featured: false,
  },
  {
    id: 'a18',
    title: 'The Eye — Digital Study',
    type: 'sketch',
    medium: 'Digital sketch · iPad',
    year: 2025,
    image: '',
    video: '/artworks/eye_sketch_ipad.mp4',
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
