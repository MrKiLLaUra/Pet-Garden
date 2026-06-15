import { useState } from 'react'
import { SITE, whatsappLink } from '../lib/site.js'
import { getOpenState } from '../lib/hours.js'
import {
  GlyphPhone,
  GlyphPin,
  GlyphClock,
  GlyphArrow,
  GlyphWhatsApp,
  Sprig,
} from '../components/illustrations/Illustrations.jsx'
import '../styles/sections/Contact.css'

const HOURS = [
  { day: 'Mon – Fri', time: '9:00 – 18:00' },
  { day: 'Saturday', time: '9:00 – 18:00' },
  { day: 'Sunday', time: 'Closed' },
]

function formMessage(form) {
  const data = new FormData(form)
  return {
    name: String(data.get('name') || '').trim(),
    email: String(data.get('email') || '').trim(),
    message: String(data.get('message') || '').trim(),
  }
}

export default function Contact() {
  const open = getOpenState()
  const [sentVia, setSentVia] = useState(null)

  // Static site, no backend: the form opens the visitor's own email app or
  // WhatsApp with the message pre-filled — nothing is sent silently.
  function sendEmail(e) {
    e.preventDefault()
    const { name, email, message } = formMessage(e.currentTarget)
    const subject = encodeURIComponent(`Website enquiry from ${name}`)
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`)
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`
    setSentVia('email')
  }

  function sendWhatsApp(e) {
    const form = e.currentTarget.form
    if (!form.reportValidity()) return
    const { name, message } = formMessage(form)
    window.open(whatsappLink(`Hi Pet Garden! I'm ${name}.\n\n${message}`), '_blank')
    setSentVia('whatsapp')
  }

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="section-head">
          <p className="kicker reveal">Contact & directions</p>
          <h2 id="contact-title" className="reveal d1">
            Come <em>say hi.</em>
          </h2>
          <p className="lede reveal d2">
            We&apos;re on Akarnanias street in Germasogeia, with free parking
            right outside. Pop in, call, or send a message — whichever suits.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-form-col reveal-left">
            <form className="contact-form" onSubmit={sendEmail}>
              <h3 className="contact-form-title">
                Send us a <em>message.</em>
              </h3>
              <label className="field">
                <span className="field-label">Your name</span>
                <input className="field-input" type="text" name="name" autoComplete="name" required />
              </label>
              <label className="field">
                <span className="field-label">Email</span>
                <input className="field-input" type="email" name="email" autoComplete="email" required />
              </label>
              <label className="field">
                <span className="field-label">What can we help with?</span>
                <textarea className="field-input field-area" name="message" rows={5} required />
              </label>
              <div className="contact-form-actions">
                <button className="btn btn-solid" type="submit">
                  Send by email
                  <GlyphArrow />
                </button>
                <button className="btn btn-wa" type="button" onClick={sendWhatsApp}>
                  <GlyphWhatsApp />
                  Send on WhatsApp
                </button>
              </div>
              <p className="contact-form-note" aria-live="polite">
                {sentVia === 'email' &&
                  `If your email app didn't open, write to ${SITE.email} or call ${SITE.phone}.`}
                {sentVia === 'whatsapp' &&
                  `If WhatsApp didn't open, message ${SITE.phone} directly or send an email instead.`}
                {!sentVia &&
                  'Both buttons open the message in your own app — email or WhatsApp, your choice.'}
              </p>
              <Sprig className="contact-form-sprig" flip />
            </form>
          </div>

          <div className="contact-info reveal-right">
            <ul className="contact-cards">
              <li className="contact-card">
                <span className="contact-card-glyph" aria-hidden="true">
                  <GlyphPin />
                </span>
                <div>
                  <h3>Find us</h3>
                  <p>
                    {SITE.address.street}, {SITE.address.area} {SITE.address.postcode}
                    <br />
                    {SITE.address.city}, {SITE.address.country}
                  </p>
                  <a
                    className="contact-card-link"
                    href={SITE.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Get directions
                    <GlyphArrow />
                  </a>
                </div>
              </li>

              <li className="contact-card">
                <span className="contact-card-glyph" aria-hidden="true">
                  <GlyphPhone />
                </span>
                <div>
                  <h3>Call or write</h3>
                  <p>
                    <a className="contact-plain-link" href={SITE.phoneHref}>
                      {SITE.phone}
                    </a>
                    <br />
                    <a className="contact-plain-link" href={`mailto:${SITE.email}`}>
                      {SITE.email}
                    </a>
                  </p>
                  <span className="contact-card-note">
                    Phone is quickest for bookings.
                  </span>
                </div>
              </li>

              <li className="contact-card">
                <span className="contact-card-glyph" aria-hidden="true">
                  <GlyphClock />
                </span>
                <div className="contact-hours">
                  <h3>Opening hours</h3>
                  <span className={`open-pill contact-pill ${open.isOpen ? 'is-open' : ''}`}>
                    <span className="dot" aria-hidden="true" />
                    {open.label}
                  </span>
                  <table className="hours-table">
                    <tbody>
                      {HOURS.map(({ day, time }) => (
                        <tr key={day} className={time === 'Closed' ? 'is-closed' : ''}>
                          <th scope="row">{day}</th>
                          <td>{time}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </li>
            </ul>

            <div className="contact-socials">
              <span className="contact-socials-label">Follow along</span>
              <a href={SITE.socials.facebook} target="_blank" rel="noreferrer">
                Facebook
              </a>
              <a href={SITE.socials.instagram} target="_blank" rel="noreferrer">
                Instagram
              </a>
              <a href={SITE.mapsUrl} target="_blank" rel="noreferrer">
                Google Maps
              </a>
            </div>
          </div>
        </div>

        <div className="contact-map reveal">
          <iframe
            title={`Map — Pet Garden, ${SITE.address.full}`}
            src={SITE.mapsEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        <p className="contact-map-note">
          Look for the green shopfront — free parking right outside the door.
        </p>
      </div>
    </section>
  )
}
