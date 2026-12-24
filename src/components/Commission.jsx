import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { site } from '../site.config.js'
import Reveal from './Reveal.jsx'

const empty = { name: '', contact: '', type: 'painting', details: '', price: '', inspiredBy: '' }

// Build the message that gets sent to the artist.
function buildMessage(f) {
  return (
    `New custom order request\n\n` +
    `Name: ${f.name}\n` +
    `Contact: ${f.contact}\n` +
    `Type: ${f.type}\n` +
    (f.inspiredBy ? `Inspired by: ${f.inspiredBy}\n` : '') +
    `Budget: ${f.price || '—'}\n\n` +
    `Details:\n${f.details || '—'}`
  )
}

const viaWhatsApp = () => site.commissionSendVia === 'whatsapp' && !!site.contact.whatsapp

function handoff(msg, name) {
  if (viaWhatsApp()) {
    window.open(`https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener')
  } else {
    const subject = `Custom order request from ${name || 'a visitor'}`
    window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}`
  }
}

// NOTE (Phase 2): this hands the request to the visitor's own email/WhatsApp,
// which can silently fail on phones with no mail app set up. The success
// screen therefore always offers a copy-and-DM fallback. The real fix is
// posting to our own backend, which comes with the Supabase phase.
export default function Commission() {
  const [f, setF] = useState(empty)
  const [sent, setSent] = useState(null) // the message that was sent, for the fallback
  const [copied, setCopied] = useState(false)

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  // "Ask about this piece" in the gallery pre-fills the form.
  useEffect(() => {
    const onPrefill = (e) => {
      const art = e.detail
      if (!art) return
      setSent(null)
      setF((prev) => ({
        ...prev,
        type: art.type,
        inspiredBy: `${art.title} (${art.medium})`,
      }))
    }
    window.addEventListener('commission:prefill', onPrefill)
    return () => window.removeEventListener('commission:prefill', onPrefill)
  }, [])

  const submit = (e) => {
    e.preventDefault()
    if (!f.name.trim() || !f.contact.trim()) return
    const msg = buildMessage(f)
    handoff(msg, f.name)
    setSent(msg)
    setCopied(false)
    setF(empty)
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(sent)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  const igDm = site.contact.instagram ? `https://ig.me/m/${site.contact.instagram}` : null

  return (
    <section id="commission" className="section commission">
      <div className="wrap commission__grid">
        <div className="commission__intro">
          <Reveal>
            <p className="eyebrow">Custom Orders Open</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="commission__title">
              Let’s make
              <br />
              something yours.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="commission__note">
              Tell me what you have in mind — your pet, a place you love, a memory worth keeping.
              I’ll reply with a quote and a timeline. Most pieces are ready within 2–4 weeks.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <ol className="commission__steps">
              <li><span>01</span> Share your idea below</li>
              <li><span>02</span> I confirm price & timeline</li>
              <li><span>03</span> Your piece is painted & shipped</li>
            </ol>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="commission__formwrap">
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="done"
                className="commission__done"
                role="status"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <div className="commission__check" aria-hidden="true">✓</div>
                <h3>Almost there — just hit send</h3>
                <p>
                  Your {viaWhatsApp() ? 'WhatsApp' : 'email app'} should have opened with everything
                  filled in. Send it and I’ll reply within a day or two.
                </p>

                <div className="commission__fallback">
                  <p>Nothing opened? Copy your request and send it to me directly:</p>
                  <div className="commission__fallback-actions">
                    <button type="button" className="btn btn--solid" onClick={copy}>
                      {copied ? 'Copied ✓' : 'Copy my request'}
                    </button>
                    {igDm && (
                      <a className="btn btn--ghost" href={igDm} target="_blank" rel="noreferrer">
                        DM on Instagram ↗
                      </a>
                    )}
                  </div>
                  {site.contact.email && (
                    <p className="commission__fallback-email">
                      or email <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
                    </p>
                  )}
                </div>

                <button type="button" className="commission__again" onClick={() => setSent(null)}>
                  Start a new request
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
                {f.inspiredBy && (
                  <div className="form__inspired">
                    <span>
                      Inspired by <strong>{f.inspiredBy}</strong>
                    </span>
                    <button
                      type="button"
                      aria-label="Remove inspiration"
                      onClick={() => setF({ ...f, inspiredBy: '' })}
                    >
                      ✕
                    </button>
                  </div>
                )}

                <div className="form__row">
                  <label className="field">
                    <span>Your name</span>
                    <input
                      value={f.name}
                      onChange={set('name')}
                      placeholder="Jane Doe"
                      autoComplete="name"
                      required
                    />
                  </label>
                  <label className="field">
                    <span>Email or Instagram</span>
                    <input
                      value={f.contact}
                      onChange={set('contact')}
                      placeholder="@handle or you@email.com"
                      autoComplete="email"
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
                    <input value={f.price} onChange={set('price')} placeholder="e.g. ₹5,000" inputMode="text" />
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
