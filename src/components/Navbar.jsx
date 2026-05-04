import { useEffect, useState } from 'react'
import '../styles/components/Navbar.css'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    function onResize() {
      if (window.innerWidth > 600) setOpen(false)
    }
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = prev
      }
    }
    return undefined
  }, [open])

  function onNavClick(e) {
    const a = e.target?.closest?.('a')
    if (!a) return
    const href = a.getAttribute('href') || ''
    if (href.startsWith('#')) setOpen(false)
  }

  return (
    <nav id="navbar">
      <a href="#hero" className="nav-logo" onClick={() => setOpen(false)}>
        <span className="mark" aria-hidden="true" />
        Pet Garden
      </a>

      <button
        type="button"
        className="nav-toggle"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open ? 'true' : 'false'}
        aria-controls="nav-links"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="nav-toggle-lines" aria-hidden="true" />
      </button>

      <ul
        id="nav-links"
        className={`nav-links ${open ? 'open' : ''}`}
        onClick={onNavClick}
      >
        <li>
          <a href="#services">Services</a>
        </li>
        <li>
          <a href="#about">About</a>
        </li>
        <li>
          <a href="#reviews">Reviews</a>
        </li>
        <li>
          <a href="#contact" className="nav-cta">
            Contact Us
          </a>
        </li>
      </ul>
    </nav>
  )
}

