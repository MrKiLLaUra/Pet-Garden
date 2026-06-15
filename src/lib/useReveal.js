import { useEffect } from 'react'

// Scroll-reveal for elements carrying .reveal / .reveal-left / .reveal-right.
// Each page calls this once; the observer is rebuilt per route so newly
// mounted content is picked up. Elements above the fold on first paint are
// revealed immediately (no pop-in), and everything is shown if the user
// prefers reduced motion — CSS handles that side.
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
    )

    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}
