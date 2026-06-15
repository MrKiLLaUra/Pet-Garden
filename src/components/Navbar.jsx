import { useEffect, useState } from 'react'
import { SITE } from '../lib/site.js'
import { getOpenState } from '../lib/hours.js'
import { Paw, GlyphPhone, GlyphPin, GlyphClock } from './illustrations/Illustrations.jsx'
import '../styles/components/Navbar.css'

const LINKS = [
  { href: '#services', id: 'services', label: 'Services' },
  { href: '#about', id: 'about', label: 'About' },
  { href: '#gallery', id: 'gallery', label: 'Gallery' },
  { href: '#reviews', id: 'reviews', label: 'Reviews' },
  { href: '#faq', id: 'faq', label: 'FAQ' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState('')
  const open = getOpenState()
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Scrollspy: highlight the nav link for the section in the middle band
  // of the viewport. The hero ('top') and contact are observed too so the
  // highlight clears when no listed section is in view.
  useEffect(() => {
    const ids = ['top', ...LINKS.map(({ id }) => id), 'contact']
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        })
      },
      { rootMargin: '-35% 0px -55% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  // Lock body scroll while the mobile menu is open; close on Escape.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])
  useEffect(() => {
    if (!menuOpen) return undefined
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <header className="site-header">
      <div className="topbar">
        <div className="wrap topbar-inner">
          <span className="topbar-item topbar-address">
            <GlyphPin className="topbar-glyph" />
            {SITE.address.short}, Limassol
          </span>
          <span className="topbar-item topbar-hours">
            <GlyphClock className="topbar-glyph" />
            Mon–Sat 9:00–18:00
          </span>
          <span className={`topbar-item topbar-state ${open.isOpen ? 'is-open' : ''}`}>
            <span className="topbar-dot" aria-hidden="true" />
            {open.isOpen ? 'Open now' : 'Closed now'}
          </span>
          <a className="topbar-item topbar-phone" href={SITE.phoneHref}>
            <GlyphPhone className="topbar-glyph" />
            {SITE.phone}
          </a>
        </div>
      </div>
      <div className="topbar-awning scallop-down" aria-hidden="true" />

      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} aria-label="Main">
        <div className="wrap navbar-inner">
          <a href="#top" className="brand" aria-label="Pet Garden — back to top">
            <span className="brand-mark" aria-hidden="true">
              <Paw className="brand-paw" />
            </span>
            <span className="brand-name">Pet&nbsp;Garden</span>
          </a>

          <ul className="nav-links">
            {LINKS.map(({ href, id, label }) => (
              <li key={href}>
                <a href={href} className={`nav-link ${activeId === id ? 'active' : ''}`}>
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <a href="#contact" className="btn btn-sun nav-cta">
              Contact us
            </a>
            <button
              type="button"
              className={`burger ${menuOpen ? 'open' : ''}`}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>

      <div id="mobile-menu" className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <nav aria-label="Mobile">
          <ul className="mobile-links">
            {LINKS.map(({ href, label }) => (
              <li key={href}>
                <a href={href} className="mobile-link" onClick={closeMenu}>
                  {label}
                </a>
              </li>
            ))}
            <li>
              <a href="#contact" className="mobile-link" onClick={closeMenu}>
                Contact
              </a>
            </li>
          </ul>
        </nav>
        <div className="mobile-menu-foot">
          <span className={`open-pill mobile-open-pill ${open.isOpen ? 'is-open' : ''}`}>
            <span className="dot" aria-hidden="true" />
            {open.label}
          </span>
          <a href={SITE.phoneHref} className="btn btn-paper mobile-call">
            <GlyphPhone />
            {SITE.phone}
          </a>
          <p className="mobile-menu-address">{SITE.address.full}</p>
        </div>
      </div>
    </header>
  )
}
