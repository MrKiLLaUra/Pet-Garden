import { whatsappLink } from '../lib/site.js'
import { GlyphWhatsApp } from './illustrations/Illustrations.jsx'
import '../styles/components/WhatsAppFab.css'

// Always-visible WhatsApp shortcut, pinned bottom-right.
export default function WhatsAppFab() {
  return (
    <a
      className="wa-fab"
      href={whatsappLink('Hi Pet Garden! ')}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Pet Garden on WhatsApp"
    >
      <GlyphWhatsApp className="wa-fab-icon" />
      <span className="wa-fab-label">WhatsApp us</span>
    </a>
  )
}
