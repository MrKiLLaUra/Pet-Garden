import {
  Bath,
  Building2,
  Clock,
  Home,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Scissors,
  ShoppingCart,
  Store,
} from 'lucide-react'
import '../styles/components/Hero.css'

export default function Hero() {
  return (
    <>
      <section id="hero">
        <div className="hero-content">
          <div className="hero-meta" aria-label="Key details">
            <span className="hero-meta-item">
              <MapPin size={16} strokeWidth={2} aria-hidden />
              Akarnanias 4, Germasogeia
            </span>
            <span className="hero-meta-sep" aria-hidden="true">
              •
            </span>
            <span className="hero-meta-item">
              <Clock size={16} strokeWidth={2} aria-hidden />
              Mon–Sat 9:00–18:00
            </span>
            <span className="hero-meta-sep" aria-hidden="true">
              •
            </span>
            <a className="hero-meta-item hero-meta-link" href="tel:+35725212254">
              <Phone size={16} strokeWidth={2} aria-hidden />
              +357 25 212254
            </a>
          </div>

          <h1>
            Pet store &amp; grooming
            <br />
            in <span>Limassol</span>
          </h1>

          <p className="hero-sub">
            Limassol&apos;s favourite pet store — expert grooming, a cosy pet hotel,
            and everything your dog or cat needs, all under one roof.
          </p>

          <div className="hero-btns">
            <a href="#services" className="btn-primary icon-btn">
              <Store size={18} strokeWidth={2} aria-hidden />
              Our Services
            </a>
            <a href="#contact" className="btn-secondary icon-btn">
              <MapPin size={18} strokeWidth={2} aria-hidden />
              Find Us
            </a>
          </div>
        </div>

        <div className="hero-image-wrap">
          <aside className="hero-panel" aria-label="Get in touch">
            <div className="hero-panel-body">
              <div className="hero-panel-kicker icon-inline">
                <MessageCircle size={14} strokeWidth={2} aria-hidden />
                Get in touch
              </div>
              <div className="hero-panel-title">Call, message, or visit</div>
              <div className="hero-service-chips" aria-label="Services">
                <span className="hero-chip">
                  <Scissors size={15} strokeWidth={2} aria-hidden />
                  Grooming
                </span>
                <span className="hero-chip">
                  <Bath size={15} strokeWidth={2} aria-hidden />
                  Baths
                </span>
                <span className="hero-chip">
                  <Building2 size={15} strokeWidth={2} aria-hidden />
                  Pet Hotel
                </span>
                <span className="hero-chip">
                  <ShoppingCart size={15} strokeWidth={2} aria-hidden />
                  Pet Shop
                </span>
              </div>

              <div className="hero-panel-actions">
                <a className="btn-primary hero-panel-btn icon-btn" href="#contact">
                  <Mail size={18} strokeWidth={2} aria-hidden />
                  Message
                </a>
                <a className="btn-secondary hero-panel-btn icon-btn" href="tel:+35725212254">
                  <Phone size={18} strokeWidth={2} aria-hidden />
                  Call
                </a>
                <a
                  className="btn-secondary hero-panel-btn icon-btn"
                  href="https://www.google.com/maps/search/Akarnanias+4+Germasogeia+Cyprus"
                  target="_blank"
                  rel="noreferrer"
                >
                  <MapPin size={18} strokeWidth={2} aria-hidden />
                  Directions
                </a>
              </div>

              <div className="hero-panel-foot">
                <Home size={16} strokeWidth={2} aria-hidden />
                <span>
                  Akarnanias 4, Germasogeia 4042 · Mon–Sat 9:00–18:00
                </span>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
