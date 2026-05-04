import { useEffect } from 'react'
import { ChevronUp } from 'lucide-react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'
import About from './components/About.jsx'
import Reviews from './components/Reviews.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

function App() {
  useEffect(() => {
    const navbar = document.getElementById('navbar')
    const backBtn = document.getElementById('back-to-top')

    function onScroll() {
      const scrolled = window.scrollY
      if (navbar) navbar.classList.toggle('scrolled', scrolled > 20)
      if (backBtn) backBtn.classList.toggle('show', scrolled > 400)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    function onBackClick() {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    backBtn?.addEventListener('click', onBackClick)

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible')
        })
      },
      { threshold: 0.12 },
    )
    document
      .querySelectorAll('.reveal, .reveal-left, .reveal-right')
      .forEach((el) => revealObserver.observe(el))

    function runCounter(el) {
      const target = parseFloat(el.dataset.count)
      const suffix = el.dataset.suffix ?? ''
      const isFloat = String(target).includes('.')
      const duration = 1100
      const start = performance.now()

      function tick(now) {
        const p = Math.min((now - start) / duration, 1)
        const eased = 1 - Math.pow(1 - p, 3)
        const val = target * eased
        el.textContent = (isFloat ? val.toFixed(1) : Math.floor(val)) + suffix
        if (p < 1) requestAnimationFrame(tick)
      }

      requestAnimationFrame(tick)
    }

    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !e.target.dataset.done) {
            e.target.dataset.done = '1'
            runCounter(e.target)
          }
        })
      },
      { threshold: 0.6 },
    )
    document.querySelectorAll('#reviews [data-count]').forEach((el) => counterObserver.observe(el))

    return () => {
      window.removeEventListener('scroll', onScroll)
      backBtn?.removeEventListener('click', onBackClick)

      revealObserver.disconnect()
      counterObserver.disconnect()
    }
  }, [])

  return (
    <>
      <button id="back-to-top" type="button" aria-label="Back to top">
        <ChevronUp size={24} strokeWidth={2.5} aria-hidden />
      </button>

      <Navbar />
      <Hero />
      <Services />
      <About />
      <Reviews />
      <Contact />
      <Footer />
    </>
  )
}

export default App
