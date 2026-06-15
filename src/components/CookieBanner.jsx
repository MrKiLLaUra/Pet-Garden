import { useEffect, useState } from 'react'
import { loadAnalytics } from '../lib/analytics.js'
import { Paw } from './illustrations/Illustrations.jsx'
import '../styles/components/CookieBanner.css'

const STORAGE_KEY = 'pg-cookie-consent'

function storedChoice() {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

// Small consent card, bottom-left. Analytics only ever loads after an
// explicit "Accept"; the choice is remembered and can be changed any time
// via "Cookie preferences" in the footer.
export default function CookieBanner() {
  // Visible on first visit only — i.e. when no stored choice exists yet.
  const [visible, setVisible] = useState(() => !storedChoice())

  useEffect(() => {
    if (storedChoice() === 'granted') loadAnalytics()

    const reopen = () => setVisible(true)
    window.addEventListener('pg:cookie-settings', reopen)
    return () => window.removeEventListener('pg:cookie-settings', reopen)
  }, [])

  function choose(choice) {
    try {
      localStorage.setItem(STORAGE_KEY, choice)
    } catch {
      // private mode — the banner will simply ask again next visit
    }
    if (choice === 'granted') loadAnalytics()
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="cookie-banner" role="dialog" aria-label="Cookie preferences" aria-live="polite">
      <div className="cookie-banner-head">
        <Paw className="cookie-paw" />
        <strong>Biscuits?</strong>
      </div>
      <p>
        We&apos;d like to use Google Analytics to see which parts of the site
        help people. No marketing cookies, no selling data — ever. Details in
        the <a href="/cookies">Cookie Policy</a>.
      </p>
      <div className="cookie-actions">
        <button type="button" className="btn btn-solid cookie-btn" onClick={() => choose('granted')}>
          Fine by me
        </button>
        <button type="button" className="btn btn-outline cookie-btn" onClick={() => choose('denied')}>
          No thanks
        </button>
      </div>
    </div>
  )
}
