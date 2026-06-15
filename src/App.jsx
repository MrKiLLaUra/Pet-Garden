import { useReveal } from './lib/useReveal.js'
import Navbar from './components/Navbar.jsx'
import Marquee from './components/Marquee.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppFab from './components/WhatsAppFab.jsx'
import CookieBanner from './components/CookieBanner.jsx'
import Hero from './sections/Hero.jsx'
import Services from './sections/Services.jsx'
import Story from './sections/Story.jsx'
import Gallery from './sections/Gallery.jsx'
import Reviews from './sections/Reviews.jsx'
import VideoSpot from './sections/VideoSpot.jsx'
import Faq from './sections/Faq.jsx'
import Contact from './sections/Contact.jsx'
import LegalPage from './legal/LegalPage.jsx'

// One landing page plus two legal documents. The legal pages get real URLs
// (/privacy, /cookies) without a router: the host rewrites everything to
// index.html and we pick the view off the pathname.
const path = window.location.pathname.replace(/\/+$/, '') || '/'

function Landing() {
  useReveal()

  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <Services />
        <Story />
        <Gallery />
        <Reviews />
        <VideoSpot />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  )
}

function App() {
  const legal = path === '/privacy' ? 'privacy' : path === '/cookies' ? 'cookies' : null

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      {legal ? <LegalPage doc={legal} /> : <Landing />}
      <CookieBanner />
    </>
  )
}

export default App
