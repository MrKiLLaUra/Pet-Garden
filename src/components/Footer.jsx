import { SITE } from '../lib/site.js'
import { Paw, GlyphStar } from './illustrations/Illustrations.jsx'
import '../styles/components/Footer.css'

// Absolute fragment URLs so the links also work from /privacy and /cookies.
const NAV = [
  { href: '/#services', label: 'Services' },
  { href: '/#about', label: 'Our story' },
  { href: '/#gallery', label: 'Gallery' },
  { href: '/#reviews', label: 'Reviews' },
  { href: '/#faq', label: 'FAQ' },
  { href: '/#contact', label: 'Find us' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-scallop scallop-up" aria-hidden="true" />
      <div className="wrap footer-inner">
        <div className="footer-brand-col">
          <a href="#top" className="footer-brand">
            <span className="footer-mark" aria-hidden="true">
              <Paw className="footer-paw" />
            </span>
            Pet Garden
          </a>
          <p className="footer-blurb">
            Family-run pet shop and grooming salon on Akarnanias street,
            Germasogeia — looking after Limassol&apos;s pets since {SITE.since}.
          </p>
          <a
            className="footer-rating"
            href={SITE.mapsUrl}
            target="_blank"
            rel="noreferrer"
          >
            <span className="footer-stars" aria-hidden="true">
              {Array.from({ length: 5 }, (_, i) => (
                <GlyphStar key={i} className="footer-star" />
              ))}
            </span>
            {SITE.rating.score} from {SITE.rating.count} Google reviews
          </a>
        </div>

        <nav className="footer-col" aria-label="Footer">
          <h4 className="footer-heading">On this page</h4>
          <ul>
            {NAV.map(({ href, label }) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-col" aria-label="Contact details">
          <h4 className="footer-heading">Say hello</h4>
          <ul>
            <li>
              <a href={SITE.phoneHref}>{SITE.phone}</a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
            <li>
              <a href={SITE.socials.facebook} target="_blank" rel="noreferrer">
                Facebook
              </a>
            </li>
            <li>
              <a href={SITE.socials.instagram} target="_blank" rel="noreferrer">
                Instagram
              </a>
            </li>
          </ul>
          <h4 className="footer-heading footer-heading-gap">Hours</h4>
          <ul>
            <li>Mon – Sat · 9:00 – 18:00</li>
            <li>Sunday · closed</li>
          </ul>
        </div>
      </div>

      <div className="wrap footer-bottom">
        <p>
          © {new Date().getFullYear()} Pet Garden · {SITE.address.full}
        </p>
        <div className="footer-bottom-right">
          <a className="footer-legal-link" href="/privacy">
            Privacy Policy
          </a>
          <a className="footer-legal-link" href="/cookies">
            Cookie Policy
          </a>
          <button
            type="button"
            className="footer-cookie-btn"
            onClick={() => window.dispatchEvent(new Event('pg:cookie-settings'))}
          >
            Cookie preferences
          </button>
          <p className="footer-built">
            Built by{' '}
            <a href="https://limen-studios.vercel.app" target="_blank" rel="noreferrer">
              Limen Studio
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
