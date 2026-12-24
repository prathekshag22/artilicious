// ─────────────────────────────────────────────────────────────
//  YOUR SETTINGS — edit the text between the quotes.
//  This is the only file you need to change for your name,
//  contact links, and the passcode for your private dashboard.
// ─────────────────────────────────────────────────────────────

export const site = {
  // Your studio / artist name (shown in the logo + hero).
  brandName: 'Artilicious',

  // A short line under your name. Keep it to a few words.
  tagline: 'Dog portraits in oil, landscapes in acrylic — made to order.',

  // A longer intro for the About section.
  // Artist's own name, shown in the About section.
  artistName: 'Pratheeksha',

  about:
    'I’m Pratheeksha, the artist behind Artilicious. I paint the beings and places people love — ' +
    'dog portraits in oil (and sometimes charcoal), landscapes and skies in acrylic and oil. ' +
    'Every piece is hand-crafted from your photos and memories, and shipped with care. ' +
    'So far I’ve delivered more than 50 custom pieces through my Instagram community.',

  // Big numbers shown on the site. Edit the value + label.
  stats: [
    { value: '50+', label: 'Works delivered' },
    { value: '4', label: 'Years painting' },
    { value: '100%', label: 'Hand-made' },
  ],

  // Shown as a live badge in the hero and on the phone order bar.
  // Avoid month names unless you'll keep it updated — a stale month looks
  // like an abandoned shop. Leave '' to hide the badge.
  availability: 'Commissions open · limited slots each month',

  // Kind words from happy customers. Swap these examples for real DMs/reviews
  // (ask your buyers — most will happily give a line!).
  testimonials: [
    {
      quote:
        'She captured my Bruno exactly — his goofy smile, everything. I cried when I unwrapped it.',
      name: 'A dog mum',
      piece: 'Oil portrait commission',
    },
    {
      quote:
        'Ordered a landscape of the place we got engaged. It hangs in our living room and everyone asks about it.',
      name: 'Happy couple',
      piece: 'Acrylic landscape',
    },
    {
      quote:
        'Fast, kind, and the sketch was better than the photo I sent her. Already ordering a second one.',
      name: 'Repeat customer',
      piece: 'Charcoal sketch',
    },
  ],

  // Frequently asked questions — edit freely, add or remove entries.
  faqs: [
    {
      q: 'How much does a custom piece cost?',
      a: 'It depends on size and detail — sketches start smaller, oil paintings on canvas are more. Send your idea through the form and I’ll reply with an exact quote, no obligation.',
    },
    {
      q: 'How long does it take?',
      a: 'Most pieces are ready in 2–4 weeks depending on my current queue. If you need it for a birthday or occasion, tell me the date and I’ll let you know honestly if it’s possible.',
    },
    {
      q: 'What photo should I send for a pet portrait?',
      a: 'A clear, well-lit photo at your pet’s eye level works best — the sharper the photo, the more of their personality I can bring into the painting. You can send a few options and I’ll pick with you.',
    },
    {
      q: 'Do you ship? How is it packed?',
      a: 'Yes — every piece is wrapped in protective layers and shipped tracked. Local pickup can also be arranged if you’re nearby.',
    },
    {
      q: 'How does payment work?',
      a: 'Once we agree on the piece and price, a small advance confirms your slot and the rest is due when your artwork is ready. You’ll see photos before it ships.',
    },
  ],

  // How people reach you. Leave a field as an empty string '' to hide that button.
  contact: {
    email: 'artilicious.io@gmail.com',
    instagram: '_.artilicious', // without the @
    // WhatsApp number in full international format, digits only (e.g. 919876543210).
    // Leave '' if you don't want a WhatsApp button.
    whatsapp: '',
    location: 'Worldwide shipping',
  },

  // When someone submits the commission form, how should the request reach you?
  //   'email'    -> opens their email app with the details pre-filled to you
  //   'whatsapp' -> opens WhatsApp with the details pre-filled (needs contact.whatsapp set)
  commissionSendVia: 'email',

  // Passcode to open your private dashboard at /admin.
  // CHANGE THIS. (It only keeps casual visitors out — see README for real security.)
  adminPasscode: 'studio2026',
}
