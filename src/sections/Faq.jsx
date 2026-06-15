import { SITE } from '../lib/site.js'
import '../styles/sections/Faq.css'

const FAQS = [
  {
    q: 'How do I book a groom?',
    a: `Call ${SITE.phone} or message us on WhatsApp — we'll find a slot in two minutes. Saturdays fill up first, so book those a few days ahead.`,
  },
  {
    q: 'How much does grooming cost?',
    a: 'It depends on size, coat condition and how much time your pet needs — a poodle in full fluff is not a beagle after a swim. We quote before we start, not after.',
  },
  {
    q: 'My dog is nervous about grooming. Can you handle that?',
    a: 'Nervous dogs are our specialty, not our excuse. Tell us when you book and we’ll plan extra time — calm pace, no cage dryers, breaks whenever they need one.',
  },
  {
    q: 'Do you groom cats?',
    a: 'Yes — with quiet handling, a calm room, and a groomer who reads feline body language. Nervous cats are welcome too.',
  },
  {
    q: 'When are you open?',
    a: 'Monday to Saturday, 9:00 to 18:00 — closed Sundays. There’s free parking right outside the door.',
  },
  {
    q: 'You don’t stock the food my pet eats. Now what?',
    a: 'Tell us the brand and we’ll order it in — we’ll call you the moment it arrives. That’s half the point of a local shop.',
  },
]

export default function Faq() {
  return (
    <section className="section faq" id="faq" aria-labelledby="faq-title">
      <div className="wrap faq-grid">
        <div className="faq-head">
          <p className="kicker reveal">Quick answers</p>
          <h2 id="faq-title" className="reveal d1">
            Asked a <em>lot.</em>
          </h2>
          <p className="lede reveal d2">
            Anything else — call {SITE.phone} and a human (who knows the
            answer) picks up.
          </p>
        </div>

        <div className="faq-list reveal d1">
          {FAQS.map(({ q, a }) => (
            <details key={q} className="faq-item">
              <summary>
                <span className="faq-q">{q}</span>
                <span className="faq-mark" aria-hidden="true" />
              </summary>
              <p className="faq-a">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
