import {
  Award,
  BookOpen,
  Building2,
  Cat,
  Dog,
  Heart,
  Leaf,
  PawPrint,
  Scissors,
} from 'lucide-react'
import '../styles/components/About.css'

const cardIcon = { size: 26, strokeWidth: 2 }

export default function About() {
  return (
    <section id="about">
      <div className="about-visual reveal-left">
        <div className="about-img-col">
          <div className="about-card">
            <div className="about-card-icon" aria-hidden="true">
              <Scissors {...cardIcon} />
            </div>
            <span className="about-card-title">Expert Groomers</span>
            <span className="about-card-blurb">
              Professional cuts, baths &amp; nail care
            </span>
          </div>
          <div className="about-card yellow">
            <div className="about-card-icon" aria-hidden="true">
              <Cat {...cardIcon} />
            </div>
            <span className="about-card-title">Cats Welcome</span>
            <span className="about-card-blurb">
              Calm handling for nervous felines
            </span>
          </div>
        </div>
        <div className="about-img-col">
          <div className="about-card green">
            <div className="about-card-icon" aria-hidden="true">
              <Building2 {...cardIcon} />
            </div>
            <span className="about-card-title">Pet Hotel</span>
            <span className="about-card-blurb">
              Cosy overnight stays while you&apos;re away
            </span>
          </div>
          <div className="about-card soft">
            <div className="about-card-icon" aria-hidden="true">
              <PawPrint {...cardIcon} />
            </div>
            <span className="about-card-title">All Breeds</span>
            <span className="about-card-blurb">
              Dogs &amp; cats of every size &amp; age
            </span>
          </div>
        </div>
      </div>

      <div className="about-text reveal-right">
        <div className="section-tag">
          <BookOpen size={14} strokeWidth={2} aria-hidden />
          Our story
        </div>
        <h2 className="section-title">
          Limassol&apos;s <span>pet-loving</span> family
        </h2>

        <p>
          Located in the heart of Germasogeia, Pet Garden has been a trusted
          destination for pet owners across Limassol since our doors first opened.
          We believe every animal deserves expert care and genuine love.
        </p>
        <p>
          Our team of trained groomers and animal lovers are dedicated to making
          each visit a comfortable, stress-free experience — for both you and your
          pet.
        </p>

        <div className="about-perks">
          <div className="perk reveal d1">
            <div className="perk-icon" aria-hidden="true">
              <Award size={18} strokeWidth={2} />
            </div>
            Trained &amp; certified grooming team
          </div>
          <div className="perk reveal d2">
            <div className="perk-icon" aria-hidden="true">
              <Heart size={18} strokeWidth={2} />
            </div>
            Trusted by Limassol families since 2016+
          </div>
          <div className="perk reveal d3">
            <div className="perk-icon" aria-hidden="true">
              <Dog size={18} strokeWidth={2} />
            </div>
            Care for dogs, cats &amp; more
          </div>
          <div className="perk reveal d4">
            <div className="perk-icon" aria-hidden="true">
              <Leaf size={18} strokeWidth={2} />
            </div>
            Pet-safe, gentle products only
          </div>
        </div>
      </div>
    </section>
  )
}
