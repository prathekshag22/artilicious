// ─────────────────────────────────────────────────────────────
//  Orders storage.
//
//  Orders are saved in this browser (localStorage). That means the
//  dashboard remembers everything on the device you use it on — no
//  server or database needed to get started.
//
//  Note: a commission submitted by a visitor on THEIR device is sent
//  to you via email/WhatsApp (see the form) and you log it in your
//  dashboard. See README "Going further" for syncing across devices.
// ─────────────────────────────────────────────────────────────

const KEY = 'artilicious.orders.v1'

export const STATUSES = ['new', 'in_progress', 'delivered']

export const STATUS_LABELS = {
  new: 'New',
  in_progress: 'In progress',
  delivered: 'Delivered',
}

function read() {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function write(orders) {
  localStorage.setItem(KEY, JSON.stringify(orders))
  // let other tabs / the dashboard react to changes
  window.dispatchEvent(new Event('orders:changed'))
}

function uid() {
  return 'o_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
}

// A few example orders so the dashboard isn't empty the first time.
// You can delete these from the dashboard once you add your own.
function seed() {
  const now = Date.now()
  const day = 86400000
  return [
    {
      id: uid(),
      name: 'Aisha Rahman',
      contact: '@aisha.r',
      type: 'painting',
      details: 'A2 acrylic portrait of her late grandfather from a photo.',
      price: '₹6,500',
      status: 'in_progress',
      createdAt: now - 6 * day,
    },
    {
      id: uid(),
      name: 'Marco Bianchi',
      contact: 'marco@example.com',
      type: 'sketch',
      details: 'Charcoal sketch of his dog, A4.',
      price: '₹1,800',
      status: 'new',
      createdAt: now - 1 * day,
    },
    {
      id: uid(),
      name: 'Priya Nair',
      contact: '@priya.paints',
      type: 'painting',
      details: 'Wedding couple, 60×80 cm oil on canvas.',
      price: '₹12,000',
      status: 'delivered',
      createdAt: now - 30 * day,
    },
  ]
}

export function getOrders() {
  let orders = read()
  if (orders === null) {
    orders = seed()
    write(orders)
  }
  return orders
}

export function addOrder(partial) {
  const orders = getOrders()
  const order = {
    id: uid(),
    name: '',
    contact: '',
    type: 'painting',
    details: '',
    price: '',
    status: 'new',
    createdAt: Date.now(),
    ...partial,
  }
  write([order, ...orders])
  return order
}

export function updateOrder(id, patch) {
  const orders = getOrders().map((o) => (o.id === id ? { ...o, ...patch } : o))
  write(orders)
}

export function deleteOrder(id) {
  write(getOrders().filter((o) => o.id !== id))
}
