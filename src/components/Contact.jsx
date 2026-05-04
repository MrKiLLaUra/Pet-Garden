import {
  Camera,
  CircleCheck,
  Clock,
  MapPin,
  Music2,
  Phone,
  Send,
  Share2,
} from 'lucide-react'
import '../styles/components/Contact.css'

export default function Contact() {
  function onSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const message = String(data.get('message') || '').trim()

    const subject = encodeURIComponent('Pet Garden — Website enquiry')
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n`,
    )

    window.location.href = `mailto:hello@petgarden.cy?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact">
      <div className="contact-info reveal-left">
        <div className="section-tag">
          <MapPin size={14} strokeWidth={2} aria-hidden />
          Find us
        </div>
        <h2 className="section-title">
          Come <span>visit</span> us
        </h2>
        <p className="section-sub">
          We&apos;re in Germasogeia, Limassol — pop in or give us a call.
        </p>

        <form className="contact-form" onSubmit={onSubmit}>
          <div className="contact-form-grid">
            <label className="contact-field">
              <span className="contact-field-label">Name</span>
              <input className="contact-input" name="name" type="text" required />
            </label>
            <label className="contact-field">
              <span className="contact-field-label">Email</span>
              <input className="contact-input" name="email" type="email" required />
            </label>
            <label className="contact-field contact-field-span">
              <span className="contact-field-label">Message</span>
              <textarea className="contact-input contact-textarea" name="message" rows={4} required />
            </label>
          </div>
          <button className="btn-primary contact-submit" type="submit">
            <Send size={18} strokeWidth={2} aria-hidden />
            Send message
          </button>
        </form>

        <div className="contact-items">
          <div className="contact-item">
            <div className="contact-icon" aria-hidden="true">
              <MapPin size={22} strokeWidth={2} />
            </div>
            <div>
              <div className="contact-label">Address</div>
              <span className="contact-value">
                Akarnanias 4, Germasogeia 4042, Cyprus
              </span>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon" aria-hidden="true">
              <Phone size={22} strokeWidth={2} />
            </div>
            <div>
              <div className="contact-label">Phone</div>
              <a href="tel:+35725212254" className="contact-value">
                +357 25 212254
              </a>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon" aria-hidden="true">
              <Clock size={22} strokeWidth={2} />
            </div>
            <div>
              <div className="contact-label">Opening Hours</div>
              <span className="contact-value">Mon – Sat: 9:00 AM – 6:00 PM</span>
              <div className="hours-badge">
                <CircleCheck size={14} strokeWidth={2} aria-hidden />
                Open 9 AM
              </div>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon" aria-hidden="true">
              <Share2 size={22} strokeWidth={2} />
            </div>
            <div>
              <div className="contact-label">Facebook</div>
              <a href="#" className="contact-value">
                Follow us on Facebook
              </a>
            </div>
          </div>
        </div>

        <div className="contact-social">
          <a className="contact-social-link" href="#">
            <Camera size={16} strokeWidth={2} aria-hidden />
            Instagram
          </a>
          <a className="contact-social-link" href="#">
            <Share2 size={16} strokeWidth={2} aria-hidden />
            Facebook
          </a>
          <a className="contact-social-link" href="#">
            <Music2 size={16} strokeWidth={2} aria-hidden />
            TikTok
          </a>
        </div>
      </div>

      <div className="contact-map reveal-right">
        <iframe
          title="Pet Garden — Akarnanias 4, Germasogeia 4042, Cyprus"
          className="contact-map-iframe"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps?q=Akarnanias+4,+Germasogeia+4042,+Cyprus&output=embed"
          allowFullScreen
        />
      </div>
    </section>
  )
}
