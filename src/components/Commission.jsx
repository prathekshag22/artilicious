import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { site } from '../site.config.js'
import { addOrder } from '../lib/orders.js'
import Reveal from './Reveal.jsx'

const empty = { name: '', contact: '', type: 'painting', details: '', price: '' }

// Build the message that gets sent to the artist.
function buildMessage(f) {
  return (
    `New custom order request\n\n` +
    `Name: ${f.name}\n` +
    `Contact: ${f.contact}\n` +
    `Type: ${f.type}\n` +
    `Budget: ${f.price || '—'}\n\n` +
    `Details:\n${f.details}`
  )
}

function handoff(f) {
  const msg = buildMessage(f)
  if (site.commissionSendVia === 'whatsapp' && site.contact.whatsapp) {
    window.open(
      `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(msg)}`,
      '_blank'
    )
  } else {
    const subject = `Custom order request from ${f.name || 'a visitor'}`
    window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(msg)}`
  }
}

export default function Commission() {
  const [f, setF] = useState(empty)
  const [sent, setSent] = useState(false)

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    if (!f.name.trim() || !f.contact.trim()) return
    // Save a copy so it appears in the dashboard on this device...
    addOrder({ ...f, status: 'new' })
    // ...and hand the details off to email / WhatsApp so it reaches the artist.
    handoff(f)
    setSent(true)
    setF(empty)
  }

  return (
    <section id="commission" className="section commission">
      <div className="wrap commission__grid">
        <div className="commission__intro">
          <Reveal>
            <p className="eyebrow">Custom Orders Open</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="commission__title">Let’s make<br />something yours.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="commission__note">
              Tell me what you have in mind — your pet, a place you love, a memory worth keeping.
              I’ll reply with a quote and a timeline. Most pieces are ready within 2–4 weeks.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <ul className="commission__steps">
              <li><span>01</span> Share your idea below</li>
              <li><span>02</span> I confirm price & timeline</li>
              <li><span>03</span> Your piece is painted & shipped</li>
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="commission__formwrap">
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="done"
                className="commission__done"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <div className="commission__check">✓</div>
                <h3>Request ready to send</h3>
                <p>
                  Your {site.commissionSendVia === 'whatsapp' ? 'WhatsApp' : 'email'} app just
                  opened with the details — hit send and I’ll get back to you shortly.
                </p>
                <button className="btn btn--ghost" onClick={() => setSent(false)}>
                  Send another
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                className="form"
                onSubmit={submit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="form__row">
                  <label className="field">
                    <span>Your name</span>
                    <input value={f.name} onChange={set('name')} placeholder="Jane Doe" required />
                  </label>
                  <label className="field">
                    <span>Email or Instagram</span>
                    <input
                      value={f.contact}
                      onChange={set('contact')}
                      placeholder="@handle or you@email.com"
                      required
                    />
                  </label>
                </div>

                <div className="form__row">
                  <label className="field">
                    <span>What would you like?</span>
                    <select value={f.type} onChange={set('type')}>
                      <option value="painting">A painting (acrylic / oil)</option>
                      <option value="sketch">A sketch (charcoal / graphite)</option>
                    </select>
                  </label>
                  <label className="field">
                    <span>Budget (optional)</span>
                    <input value={f.price} onChange={set('price')} placeholder="e.g. ₹5,000" />
                  </label>
                </div>

                <label className="field">
                  <span>Tell me about it</span>
                  <textarea
                    value={f.details}
                    onChange={set('details')}
                    rows={4}
                    placeholder="e.g. My dog Bruno from his best photo — A3 charcoal, needed by the 20th…"
                  />
                </label>

                <button type="submit" className="btn btn--solid form__submit">
                  Send my request →
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  )
}
