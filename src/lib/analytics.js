import { SITE } from './site.js'

// Loads Google Analytics 4 — called only after the visitor accepts cookies.
// Does nothing until a real measurement ID is set in src/lib/site.js.
export function loadAnalytics() {
  const id = SITE.gaId
  if (!id || id.includes('XXXX') || window.gtag) return

  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${id}`
  document.head.appendChild(s)

  window.dataLayer = window.dataLayer || []
  function gtag() {
    window.dataLayer.push(arguments)
  }
  window.gtag = gtag
  gtag('js', new Date())
  gtag('config', id, { anonymize_ip: true })
}
