import { Paw } from './illustrations/Illustrations.jsx'

const WORDS = ['Grooming', 'Baths', 'De-shedding', 'Food & treats', 'Nail trims', 'Toys & leads']

function Group({ hidden }) {
  return (
    <div className="marquee-group" aria-hidden={hidden || undefined}>
      {WORDS.map((w) => (
        <span key={w} style={{ display: 'inline-flex', alignItems: 'center', gap: 34 }}>
          {w}
          <Paw />
        </span>
      ))}
    </div>
  )
}

// Slow-scrolling shopfront strip. The track holds two identical groups so the
// -50% translate loops seamlessly; the copy is read once by screen readers.
export default function Marquee() {
  return (
    <div className="marquee" role="marquee" aria-label={WORDS.join(', ')}>
      <div className="marquee-track">
        <Group />
        <Group hidden />
      </div>
    </div>
  )
}
