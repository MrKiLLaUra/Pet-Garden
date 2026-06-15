import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Fonts are self-hosted (GDPR: no visitor IPs sent to Google Fonts).
// opsz variants carry the full optical-size axis Fraunces is loved for.
import '@fontsource-variable/fraunces/opsz.css'
import '@fontsource-variable/fraunces/opsz-italic.css'
import '@fontsource-variable/karla/wght.css'
import '@fontsource-variable/karla/wght-italic.css'
// globals.css must load before component styles so their overrides win
import './styles/globals.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
