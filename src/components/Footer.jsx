import { Heart, LayoutGrid, PawPrint, Phone } from 'lucide-react'
import '../styles/components/Footer.css'

export default function Footer() {
  return (
    <>
      <footer>
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#hero" className="nav-logo">
              <PawPrint size={20} strokeWidth={2} aria-hidden />
              Pet Garden
            </a>
            <p>
              Your trusted pet store and grooming salon in Germasogeia, Limassol,
              Cyprus.
            </p>
          </div>

          <div className="footer-links">
            <h4>
              <LayoutGrid size={16} strokeWidth={2} aria-hidden />
              Services
            </h4>
            <ul>
              <li>
                <a href="#services">Grooming &amp; Styling</a>
              </li>
              <li>
                <a href="#services">Dog &amp; Cat Baths</a>
              </li>
              <li>
                <a href="#services">Pet Hotel</a>
              </li>
              <li>
                <a href="#services">Pet Shop</a>
              </li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>
              <Phone size={16} strokeWidth={2} aria-hidden />
              Contact
            </h4>
            <ul>
              <li>
                <a href="tel:+35725212254">+357 25 212254</a>
              </li>
              <li>
                <a href="#">Facebook Page</a>
              </li>
              <li>
                <a href="#contact">Find Us</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy-line">
            <span>
              © 2026 Pet Garden · Akarnanias 4, Germasogeia 4042, Cyprus · Made with
              care for pets everywhere
            </span>
            <Heart size={14} strokeWidth={2} aria-hidden />
          </p>
          <p className="footer-built-by">
            Built by{' '}
            <a
              className="footer-built-by-link"
              href="https://limen-studios.vercel.app"
              target="_blank"
              rel="noreferrer"
            >
              Limen Studio
            </a>
          </p>
        </div>
      </footer>
    </>
  )
}
