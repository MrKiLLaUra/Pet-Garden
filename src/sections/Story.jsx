import { SITE } from '../lib/site.js'
import { Stamp, GlyphStar } from '../components/illustrations/Illustrations.jsx'
import '../styles/sections/Story.css'

const FACTS = [
  { num: '2016', label: 'Family-run since' },
  { num: '4.8', label: 'Google rating', star: true },
  { num: '167', label: 'Google reviews' },
  { num: '6', label: 'Days a week' },
]

export default function Story() {
  return (
    <section className="section story" id="about" aria-labelledby="story-title">
      <div className="wrap story-grid">
        <div className="story-text reveal-left">
          <p className="kicker">Our story</p>
          <h2 id="story-title">
            Small, <em>on purpose.</em>
          </h2>
          <p>
            Pet Garden has been part of Germasogeia since {SITE.since} — small
            enough to recognise the regulars, and most of their dogs, by name.
          </p>
          <p>
            Plenty of places will sell you dog food. Fewer will remember that
            your dog is scared of the dryer, prefers the salmon one, and had a
            sore ear last spring. That&apos;s the whole idea here: the same
            trained, certified team handles the first puppy groom, the big
            seasonal de-shed and the bag of food on the way out — calmly, and
            without rushing your pet through the door.
          </p>
          <p>
            Dogs and cats are our bread and butter, though the occasional
            rabbit has been known to pass through. Everything we use on the
            grooming table is gentle and skin-safe; everything on the shelves
            is something we&apos;d feed our own.
          </p>
        </div>

        <aside className="story-side reveal-right" aria-label="Pet Garden at a glance">
          <Stamp className="story-stamp stamp-spin" />
          <ul className="story-facts">
            {FACTS.map(({ num, label, star }) => (
              <li key={label}>
                <span className="story-fact-num">
                  {num}
                  {star && <GlyphStar className="story-star" />}
                </span>
                {label}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
}
