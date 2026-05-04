import { MessageSquareText, Star } from 'lucide-react'
import '../styles/components/Reviews.css'

function StarRow({ count = 5, size = 15, className = '', label }) {
  return (
    <span
      className={`star-row ${className}`.trim()}
      role="img"
      aria-label={label}
    >
      {Array.from({ length: count }, (_, i) => (
        <Star
          key={i}
          size={size}
          strokeWidth={1.5}
          fill="currentColor"
          aria-hidden
        />
      ))}
    </span>
  )
}

export default function Reviews() {
  return (
    <section id="reviews">
      <div className="reviews-header">
        <div className="section-tag reveal">
          <MessageSquareText size={14} strokeWidth={2} aria-hidden />
          Reviews
        </div>
        <h2 className="section-title reveal d1">
          What pet owners <span>say</span>
        </h2>
        <p className="section-sub reveal d2">
          A few words from our customers in Limassol.
        </p>

        <div className="rating-summary reveal d3" aria-label="Google rating summary">
          <div className="rating-big" data-count="4.8" data-suffix="">
            4.8
          </div>
          <div className="rating-info">
            <div className="rating-stars-big" aria-hidden="true">
              <StarRow count={5} size={20} className="star-row--lg" label="5 out of 5 stars" />
            </div>
            <div className="rating-count">
              Based on{' '}
              <span className="rating-count-num" data-count="167" data-suffix="">
                167
              </span>{' '}
              Google reviews
            </div>
          </div>
        </div>
      </div>

      <div className="reviews-grid">
        <div className="review-card reveal d1">
          <div className="review-stars">
            <StarRow count={5} label="5 out of 5 stars" />
          </div>
          <p className="review-text">
            &quot;I bring my dog Honey to groomers only to Pet Garden. Always amazing
            service and quality of haircut. My baby looks amazing.&quot;
          </p>
          <div className="review-author">
            <div className="review-avatar orange">В</div>
            <div>
              <div className="review-name">Виктория Лазаренко</div>
              <div className="review-date">Google Review</div>
            </div>
          </div>
        </div>

        <div className="review-card reveal d2">
          <div className="review-stars">
            <StarRow count={5} label="5 out of 5 stars" />
          </div>
          <p className="review-text">
            &quot;Wide selection of supplies — a great one-stop shop for pet owners. I
            had a great experience at Pet Garden.&quot;
          </p>
          <div className="review-author">
            <div className="review-avatar green">G</div>
            <div>
              <div className="review-name">Georgia Christou</div>
              <div className="review-date">Google Review</div>
            </div>
          </div>
        </div>

        <div className="review-card reveal d3">
          <div className="review-stars">
            <StarRow count={5} label="5 out of 5 stars" />
          </div>
          <p className="review-text">
            &quot;We&apos;ve been visiting since 2016 and are extremely satisfied. The
            staff is well trained and professional — the best in Limassol.&quot;
          </p>
          <div className="review-author">
            <div className="review-avatar brown">K</div>
            <div>
              <div className="review-name">Keti Athanasiou</div>
              <div className="review-date">Google Review</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
