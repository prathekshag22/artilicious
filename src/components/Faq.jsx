import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { site } from '../site.config.js'
import Reveal from './Reveal.jsx'

function Item({ q, a, open, onToggle }) {
  return (
    <div className={`faq__item ${open ? 'faq__item--open' : ''}`}>
      <button className="faq__q" onClick={onToggle} aria-expanded={open}>
        <span>{q}</span>
        <span className="faq__plus">{open ? '–' : '+'}</span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className="faq__a"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <p>{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Faq() {
  const [open, setOpen] = useState(0) // first question open by default
  if (!site.faqs?.length) return null
  return (
    <section id="faq" className="section faq">
      <div className="wrap faq__grid">
        <div>
          <Reveal>
            <p className="eyebrow">Good to Know</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="faq__title">Questions,<br />answered.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="faq__note">
              Anything else? Message me on{' '}
              <a
                href={`https://instagram.com/${site.contact.instagram}`}
                target="_blank"
                rel="noreferrer"
                className="faq__ig"
              >
                Instagram
              </a>{' '}
              — I reply to every DM.
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <div className="faq__list">
            {site.faqs.map((f, i) => (
              <Item
                key={i}
                q={f.q}
                a={f.a}
                open={open === i}
                onToggle={() => setOpen(open === i ? -1 : i)}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
