import {
  Dog,
  Cat,
  GroomScene,
  ShopScene,
  Plant,
  LostDog,
} from '../components/illustrations/Illustrations.jsx'
import '../styles/sections/Gallery.css'

// Postcard wall. Two kinds of frames:
//   { img: '/gallery/file.jpg', alt: '…', caption: '…' }   — a real photo
//   { art: <Dog />, tint: 'tint-…', caption: '…' }          — a drawn scene
// To show real photos (dogs, the shop, the team): drop files into
// public/gallery/ and replace entries below with the img form. Mixing
// photos and drawings is fine — the frames handle both.
const FRAMES = [
  { art: <GroomScene />, tint: 'tint-marigold', caption: 'Bath o’clock', rotate: '-2deg' },
  { art: <Dog />, tint: 'tint-leaf', caption: 'Fresh off the table', rotate: '1.4deg' },
  { art: <LostDog />, tint: 'tint-clay', caption: 'Did someone say treats?', rotate: '-1deg' },
  { art: <ShopScene />, tint: 'tint-leaf', caption: 'Restock day', rotate: '1.8deg' },
  { art: <Cat />, tint: 'tint-marigold', caption: 'Quality control', rotate: '-1.6deg' },
  { art: <Plant />, tint: 'tint-clay', caption: 'The garden bit', rotate: '0.8deg' },
]

export default function Gallery() {
  return (
    <section className="section gallery" id="gallery" aria-labelledby="gallery-title">
      <div className="wrap">
        <div className="section-head gallery-head">
          <p className="kicker reveal">The postcard wall</p>
          <h2 id="gallery-title" className="reveal d1">
            Scenes from the <em>shop.</em>
          </h2>
          <p className="lede reveal d2">
            A typical week at Akarnanias 4 — suds, snoozes and the occasional
            heroic mess.
          </p>
        </div>

        <div className="gallery-grid">
          {FRAMES.map(({ img, alt, art, tint, caption, rotate }, i) => (
            <figure
              key={caption}
              className={`gallery-card reveal d${(i % 3) + 1}`}
              style={{ '--rot': rotate }}
            >
              <span className="gallery-tape" aria-hidden="true" />
              <div className={`gallery-art ${img ? 'is-photo' : tint}`}>
                {img ? <img src={img} alt={alt || caption} loading="lazy" /> : art}
              </div>
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
