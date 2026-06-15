import { SITE, REVIEWS } from '../lib/site.js'
import { GlyphStar, GlyphArrow } from '../components/illustrations/Illustrations.jsx'
import '../styles/sections/Reviews.css'

export default function Reviews() {
  return (
    <>
      <div className="scallop-up reviews-scallop" aria-hidden="true" />
      <section className="home-reviews" id="reviews" aria-labelledby="reviews-title">
        <div className="wrap">
          <div className="reviews-head">
            <p className="kicker reviews-kicker reveal">Word of mouth</p>
            <h2 id="reviews-title" className="reveal d1">
              Limassol owners <em>talk.</em>
            </h2>
            <p className="reviews-sub reveal d2">
              {SITE.rating.score} stars across {SITE.rating.count} Google
              reviews — here are a few, word for word.
            </p>
          </div>

          <div className="reviews-grid">
            {REVIEWS.map(({ text, name, initial }, i) => (
              <figure key={name} className={`review-card reveal d${i + 1}`}>
                <span className="review-stars" role="img" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }, (_, s) => (
                    <GlyphStar key={s} className="review-star" />
                  ))}
                </span>
                <blockquote>“{text}”</blockquote>
                <figcaption>
                  <span className="review-avatar" aria-hidden="true">
                    {initial}
                  </span>
                  <span>
                    <span className="review-name">{name}</span>
                    <span className="review-source">Google review</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="reviews-foot reveal">
            <a className="btn btn-ghost" href={SITE.mapsUrl} target="_blank" rel="noreferrer">
              Read them all on Google
              <GlyphArrow />
            </a>
          </div>
        </div>
      </section>
      <div className="scallop-down reviews-scallop" aria-hidden="true" />
    </>
  )
}
