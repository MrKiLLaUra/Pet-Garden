import { useEffect } from 'react'
import Footer from '../components/Footer.jsx'
import { Paw, GlyphArrow } from '../components/illustrations/Illustrations.jsx'
import Privacy from './Privacy.jsx'
import Cookies from './Cookies.jsx'
import '../styles/legal/Legal.css'

const DOCS = {
  privacy: {
    title: 'Privacy Policy',
    metaTitle: 'Privacy Policy — Pet Garden, Limassol',
    body: <Privacy />,
  },
  cookies: {
    title: 'Cookie Policy',
    metaTitle: 'Cookie Policy — Pet Garden, Limassol',
    body: <Cookies />,
  },
}

export default function LegalPage({ doc }) {
  const { title, metaTitle, body } = DOCS[doc]

  useEffect(() => {
    document.title = metaTitle
  }, [metaTitle])

  return (
    <>
      <header className="legal-header">
        <div className="wrap legal-header-inner">
          <a href="/" className="brand" aria-label="Pet Garden — home">
            <span className="brand-mark" aria-hidden="true">
              <Paw className="brand-paw" />
            </span>
            <span className="brand-name">Pet&nbsp;Garden</span>
          </a>
          <a href="/" className="legal-back">
            <GlyphArrow className="legal-back-arrow" />
            Back to the site
          </a>
        </div>
      </header>

      <main id="main" className="legal-main">
        <div className="wrap legal-wrap">
          <p className="kicker">The legal bit</p>
          <h1 className="legal-title">{title}</h1>
          <p className="legal-updated">Last updated: 10 June 2026</p>
          <article className="legal-body">{body}</article>
        </div>
      </main>

      <Footer />
    </>
  )
}
