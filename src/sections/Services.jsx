import { SITE } from '../lib/site.js'
import {
  GroomScene,
  ShopScene,
  Paw,
  GlyphPhone,
} from '../components/illustrations/Illustrations.jsx'
import '../styles/sections/Services.css'

const SERVICES = [
  {
    title: 'Grooming & baths',
    text: 'Wash, cut, nails and ears — at the pace your pet can actually handle. Nervous dogs and first-time puppies are our specialty.',
    scene: <GroomScene className="service-art" />,
    tint: 'tint-marigold',
    tag: 'Most booked',
    points: [
      'Full grooms, baths & de-shedding',
      'Gentle first grooms for puppies',
      'Cats welcome — quiet handling',
    ],
  },
  {
    title: 'The shop',
    text: 'Food, litter, toys and leads — shelves stocked with what Limassol pets actually eat, by people who own pets themselves.',
    scene: <ShopScene className="service-art" />,
    tint: 'tint-clay',
    tag: 'Walk right in',
    points: [
      'Food, treats, litter & hygiene',
      'Leads & harnesses fitted on the spot',
      'Don’t see it? We’ll order it in',
    ],
  },
]

export default function Services() {
  return (
    <section className="section home-services" id="services" aria-labelledby="services-title">
      <div className="wrap">
        <div className="section-head">
          <p className="kicker reveal">What we do</p>
          <h2 id="services-title" className="reveal d1">
            Two things, done <em>properly.</em>
          </h2>
          <p className="lede reveal d2">
            No upsells, no fuss — just what the dogs and cats of Germasogeia
            keep coming back for.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map(({ title, text, scene, tint, tag, points }, i) => (
            <article key={title} className={`ticket service-ticket reveal d${i + 1}`}>
              <span className={`service-disc ${tint}`}>{scene}</span>
              <span className="service-tag">{tag}</span>
              <h3>{title}</h3>
              <p>{text}</p>
              <ul className="service-points">
                {points.map((pt) => (
                  <li key={pt}>
                    <Paw className="service-point-paw" />
                    {pt}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="price-note reveal">
          <div className="price-note-text">
            <h3 className="price-note-title">
              Pricing, the <em>honest way.</em>
            </h3>
            <p>
              Every coat and every stay is different — so we quote before we
              start, not after. Call and we&apos;ll price it in two minutes.
            </p>
          </div>
          <a className="btn btn-solid price-note-btn" href={SITE.phoneHref}>
            <GlyphPhone />
            {SITE.phone}
          </a>
        </div>
      </div>
    </section>
  )
}
