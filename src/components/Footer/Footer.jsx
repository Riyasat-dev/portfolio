import { NAV_LINKS } from '../../data/site'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <a href="#home" className="footer-brand">
          <span className="navbar-logo">RA</span>
          <span>Riyasat Ali</span>
        </a>

        <nav className="footer-links" aria-label="Footer">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <p className="footer-note">© {year} Riyasat Ali. Built with React &amp; Three.js.</p>
      </div>
    </footer>
  )
}
