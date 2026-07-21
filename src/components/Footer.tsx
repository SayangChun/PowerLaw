import { footer, navLinks } from '../data/content'
import './Footer.css'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <strong>{footer.brand}</strong>
          <p>{footer.tagline}</p>
        </div>
        <div className="footer__links">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </div>
        <p className="footer__note">{footer.note}</p>
      </div>
    </footer>
  )
}
