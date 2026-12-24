import { site } from '../site.config.js'
import Magnetic from './Magnetic.jsx'

export default function Footer() {
  const { contact } = site
  return (
    <footer id="contact" className="footer">
      <div className="wrap">
        <div className="footer__top">
          <h2 className="footer__big">
            Have an idea?<br />Let’s paint it.
          </h2>
          <Magnetic>
            <a href="#commission" className="btn btn--solid footer__cta">
              Customize your order
            </a>
          </Magnetic>
        </div>

        <div className="footer__links">
          {contact.instagram && (
            <a href={`https://instagram.com/${contact.instagram}`} target="_blank" rel="noreferrer">
              Instagram ↗
            </a>
          )}
          {contact.email && <a href={`mailto:${contact.email}`}>{contact.email}</a>}
          {contact.whatsapp && (
            <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer">
              WhatsApp ↗
            </a>
          )}
        </div>

        <div className="footer__bottom">
          <span>
            © {new Date().getFullYear()} {site.brandName}. {contact.location}
          </span>
        </div>
      </div>
    </footer>
  )
}
