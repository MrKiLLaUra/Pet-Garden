import { SITE } from '../lib/site.js'
import { getOpenState } from '../lib/hours.js'
import {
  Dog,
  Cat,
  Plant,
  Stamp,
  Paw,
  GlyphPhone,
  GlyphArrow,
} from '../components/illustrations/Illustrations.jsx'
import '../styles/sections/Hero.css'

export default function Hero() {
  const open = getOpenState()

  return (
    <section className="home-hero" id="top">
      <div className="wrap home-hero-inner">
        <div className="home-hero-text">
          <p className="kicker">
            Germasogeia · Limassol
            <Paw className="kicker-paw" />
            since {SITE.since}
          </p>
          <h1>
            Groomed, fed &<br />
            <em>properly fussed over.</em>
          </h1>
          <p className="lede">
            Pet Garden is the little family-run shop on Akarnanias street —
            proper grooming, and shelves that are actually stocked when you
            need them.
          </p>
          <div className="home-hero-actions">
            <a className="btn btn-solid" href={SITE.phoneHref}>
              <GlyphPhone />
              Call to book
            </a>
            <a className="btn btn-outline" href="#services">
              What we do
              <GlyphArrow />
            </a>
          </div>
          <span className={`open-pill home-open-pill ${open.isOpen ? 'is-open' : ''}`}>
            <span className="dot" aria-hidden="true" />
            {open.label}
          </span>
        </div>

        <div className="home-hero-scene" aria-hidden="true">
          <div className="hero-arch" />
          <Plant className="hero-plant" />
          <Dog className="hero-dog" />
          <Cat className="hero-cat" />
          <Stamp className="hero-stamp stamp-spin" />
          <Paw className="hero-paw hero-paw-1" />
          <Paw className="hero-paw hero-paw-2" />
          <Paw className="hero-paw hero-paw-3" />
        </div>
      </div>
    </section>
  )
}
