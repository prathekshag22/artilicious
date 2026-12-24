import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { site } from '../site.config.js'
import {
  getOrders,
  addOrder,
  updateOrder,
  deleteOrder,
  STATUSES,
  STATUS_LABELS,
} from '../lib/orders.js'
import '../styles/admin.css'

const SESSION_KEY = 'artilicious.admin.unlocked'

/* ---------- passcode gate ---------- */
function Gate({ onUnlock }) {
  const [pass, setPass] = useState('')
  const [err, setErr] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    if (pass === site.adminPasscode) {
      sessionStorage.setItem(SESSION_KEY, '1')
      onUnlock()
    } else {
      setErr(true)
    }
  }

  return (
    <div className="gate">
      <motion.form
        className="gate__card"
        onSubmit={submit}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="eyebrow">{site.brandName}</p>
        <h1 className="gate__title">Studio dashboard</h1>
        <p className="gate__sub">Enter your passcode to manage orders.</p>
        <input
          type="password"
          value={pass}
          autoFocus
          onChange={(e) => {
            setPass(e.target.value)
            setErr(false)
          }}
          placeholder="Passcode"
          className={`gate__input ${err ? 'gate__input--err' : ''}`}
        />
        {err && <span className="gate__err">Wrong passcode. Try again.</span>}
        <button className="btn btn--solid" type="submit">
          Unlock
        </button>
        <Link to="/" className="gate__back">
          ← Back to site
        </Link>
      </motion.form>
    </div>
  )
}

/* ---------- add / edit order form ---------- */
const blank = { name: '', contact: '', type: 'painting', details: '', price: '', status: 'new' }

function OrderForm({ initial, onSave, onCancel }) {
  const [f, setF] = useState(initial || blank)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const save = (e) => {
    e.preventDefault()
    if (!f.name.trim()) return
    onSave(f)
  }

  return (
    <motion.form
      className="oform"
      onSubmit={save}
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
    >
      <div className="oform__grid">
        <input placeholder="Customer name" value={f.name} onChange={set('name')} required />
        <input placeholder="Contact (@ / email)" value={f.contact} onChange={set('contact')} />
        <select value={f.type} onChange={set('type')}>
          <option value="painting">Painting</option>
          <option value="sketch">Sketch</option>
        </select>
        <input placeholder="Price" value={f.price} onChange={set('price')} />
        <select value={f.status} onChange={set('status')}>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {STATUS_LABELS[s]}
            </option>
          ))}
        </select>
      </div>
      <textarea
        placeholder="Details…"
        rows={2}
        value={f.details}
        onChange={set('details')}
      />
      <div className="oform__actions">
        <button type="submit" className="btn btn--solid btn--sm">
          Save
        </button>
        <button type="button" className="btn btn--ghost btn--sm" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </motion.form>
  )
}

/* ---------- single order card ---------- */
function OrderCard({ order, onMove, onEdit, onDelete }) {
  const date = new Date(order.createdAt).toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
  return (
    <motion.div layout className="ocard" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="ocard__head">
        <div>
          <h4 className="ocard__name">{order.name}</h4>
          <span className="ocard__contact">{order.contact || '—'}</span>
        </div>
        <span className={`ocard__type ocard__type--${order.type}`}>{order.type}</span>
      </div>
      {order.details && <p className="ocard__details">{order.details}</p>}
      <div className="ocard__foot">
        <span className="ocard__price">{order.price || ''}</span>
        <span className="ocard__date">{date}</span>
      </div>
      <div className="ocard__actions">
        <select
          className="ocard__status"
          value={order.status}
          onChange={(e) => onMove(order.id, e.target.value)}
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {STATUS_LABELS[s]}
            </option>
          ))}
        </select>
        <button onClick={() => onEdit(order)} className="ocard__btn" title="Edit">
          ✎
        </button>
        <button onClick={() => onDelete(order.id)} className="ocard__btn ocard__btn--del" title="Delete">
          ✕
        </button>
      </div>
    </motion.div>
  )
}

/* ---------- dashboard ---------- */
function Dashboard() {
  const [orders, setOrders] = useState(getOrders)
  const [adding, setAdding] = useState(false)
  const [editing, setEditing] = useState(null)
  const [query, setQuery] = useState('')

  useEffect(() => {
    const sync = () => setOrders(getOrders())
    window.addEventListener('orders:changed', sync)
    return () => window.removeEventListener('orders:changed', sync)
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return orders
    return orders.filter(
      (o) =>
        o.name.toLowerCase().includes(q) ||
        o.contact.toLowerCase().includes(q) ||
        o.details.toLowerCase().includes(q)
    )
  }, [orders, query])

  const columns = STATUSES.map((s) => ({
    status: s,
    items: filtered.filter((o) => o.status === s),
  }))

  const totals = {
    all: orders.length,
    delivered: orders.filter((o) => o.status === 'delivered').length,
    active: orders.filter((o) => o.status !== 'delivered').length,
  }

  const handleSave = (data) => {
    if (editing) {
      updateOrder(editing.id, data)
      setEditing(null)
    } else {
      addOrder(data)
      setAdding(false)
    }
  }

  return (
    <div className="dash">
      <header className="dash__bar">
        <div className="wrap dash__bar-inner">
          <Link to="/" className="dash__brand">
            {site.brandName}
            <span>studio</span>
          </Link>
          <div className="dash__stats">
            <span><b>{totals.all}</b> total</span>
            <span><b>{totals.active}</b> active</span>
            <span><b>{totals.delivered}</b> delivered</span>
          </div>
          <button
            className="dash__signout"
            onClick={() => {
              sessionStorage.removeItem(SESSION_KEY)
              window.location.reload()
            }}
          >
            Lock ⌵
          </button>
        </div>
      </header>

      <div className="wrap dash__body">
        <div className="dash__controls">
          <input
            className="dash__search"
            placeholder="Search orders…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            className="btn btn--solid btn--sm"
            onClick={() => {
              setEditing(null)
              setAdding((a) => !a)
            }}
          >
            {adding ? 'Close' : '+ New order'}
          </button>
        </div>

        <AnimatePresence>
          {(adding || editing) && (
            <OrderForm
              key={editing ? editing.id : 'new'}
              initial={editing}
              onSave={handleSave}
              onCancel={() => {
                setAdding(false)
                setEditing(null)
              }}
            />
          )}
        </AnimatePresence>

        <div className="board">
          {columns.map((col) => (
            <div key={col.status} className="board__col">
              <div className="board__col-head">
                <h3>{STATUS_LABELS[col.status]}</h3>
                <span>{col.items.length}</span>
              </div>
              <div className="board__col-body">
                <AnimatePresence>
                  {col.items.map((o) => (
                    <OrderCard
                      key={o.id}
                      order={o}
                      onMove={(id, status) => updateOrder(id, { status })}
                      onEdit={(order) => {
                        setAdding(false)
                        setEditing(order)
                      }}
                      onDelete={(id) => deleteOrder(id)}
                    />
                  ))}
                </AnimatePresence>
                {col.items.length === 0 && <p className="board__empty">Nothing here yet.</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Admin() {
  const [unlocked, setUnlocked] = useState(
    () => sessionStorage.getItem(SESSION_KEY) === '1'
  )
  if (!unlocked) return <Gate onUnlock={() => setUnlocked(true)} />
  return <Dashboard />
}
