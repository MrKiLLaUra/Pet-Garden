import {
  Bath,
  Building2,
  Calendar,
  Cat,
  Dog,
  PawPrint,
  Scissors,
  ShoppingCart,
  Sparkles,
  Star,
} from 'lucide-react'
import '../styles/components/Services.css'

export default function Services() {
  return (
    <section id="services">
      <div className="section-tag reveal">
        <Sparkles size={14} strokeWidth={2} aria-hidden />
        What we offer
      </div>
      <h2 className="section-title reveal d1">
        Everything your pet <span>deserves</span>
      </h2>
      <p className="section-sub reveal d2">
        From fluffy haircuts to cosy overnight stays — we treat every pet like our
        own.
      </p>

      <div className="services-grid">
        <div className="service-card reveal d1">
          <span className="service-icon" aria-hidden="true">
            <Scissors size={22} strokeWidth={2} />
          </span>
          <h3>Grooming &amp; Styling</h3>
          <p>
            Professional grooming for dogs and cats — baths, haircuts, nail trims,
            and more. Your pet will leave looking and feeling their very best.
          </p>
          <span className="service-tag">
            <Star size={13} strokeWidth={2} fill="currentColor" aria-hidden />
            Most popular
          </span>
        </div>

        <div className="service-card reveal d2">
          <span className="service-icon" aria-hidden="true">
            <Bath size={22} strokeWidth={2} />
          </span>
          <h3>Dog &amp; Cat Baths</h3>
          <p>
            Deep clean washes using gentle, pet-safe products. Perfect for a fresh
            coat and happy skin — especially after muddy adventures.
          </p>
          <span className="service-tag">
            <PawPrint size={13} strokeWidth={2} aria-hidden />
            All breeds
          </span>
        </div>

        <div className="service-card reveal d3">
          <span className="service-icon" aria-hidden="true">
            <Building2 size={22} strokeWidth={2} />
          </span>
          <h3>Pet Hotel</h3>
          <p>
            Going away? Your furry friend stays in safe, caring hands. Our pet
            hotel provides a warm, comfortable environment so you can travel
            worry-free.
          </p>
          <span className="service-tag">
            <Calendar size={13} strokeWidth={2} aria-hidden />
            Book in advance
          </span>
        </div>

        <div className="service-card reveal d4">
          <span className="service-icon" aria-hidden="true">
            <ShoppingCart size={22} strokeWidth={2} />
          </span>
          <h3>Pet Shop</h3>
          <p>
            A wide selection of food, toys, accessories, and healthcare products
            for dogs, cats, and more. Everything your pet needs in one place.
          </p>
          <span className="service-tag">
            <Dog size={13} strokeWidth={2} aria-hidden />
            <Cat size={13} strokeWidth={2} aria-hidden />
            Cats &amp; dogs
          </span>
        </div>
      </div>
    </section>
  )
}
