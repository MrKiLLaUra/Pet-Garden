// Single source of truth for Pet Garden business facts.
// If the shop's details change, change them here and nowhere else.

export const SITE = {
  name: 'Pet Garden',
  legalLine: 'Pet shop · Grooming',
  since: 2016,
  phone: '+357 25 212254',
  phoneHref: 'tel:+35725212254',
  email: 'hello@petgarden.cy',
  address: {
    street: 'Akarnanias 4',
    area: 'Germasogeia',
    postcode: '4042',
    city: 'Limassol',
    country: 'Cyprus',
    short: 'Akarnanias 4, Germasogeia',
    full: 'Akarnanias 4, Germasogeia 4042, Limassol, Cyprus',
  },
  mapsUrl: 'https://www.google.com/maps/search/Pet+Garden+Akarnanias+4+Germasogeia+Cyprus',
  mapsEmbed:
    'https://www.google.com/maps?q=Akarnanias+4,+Germasogeia+4042,+Cyprus&output=embed',
  rating: { score: 4.8, count: 167 },
  hours: { days: 'Mon – Sat', open: '9:00', close: '18:00', closed: 'Sunday' },

  // WhatsApp number, digits only with country code. Currently the shop
  // landline — replace with the WhatsApp Business mobile if different.
  whatsapp: '35725212254',

  // TODO: replace with the shop's real profile URLs before launch.
  socials: {
    facebook: 'https://www.facebook.com/',
    instagram: 'https://www.instagram.com/',
  },

  // Google Analytics 4 measurement ID, e.g. 'G-AB12CD34EF'.
  // Leave as-is and analytics stays off; it only ever loads after the
  // visitor accepts cookies (see CookieBanner).
  gaId: 'G-XXXXXXXXXX',

  // Paste a YouTube link (watch or share URL) to show the video section,
  // e.g. 'https://www.youtube.com/watch?v=abcdefghijk'. Empty = hidden.
  videoUrl: '',
}

export function whatsappLink(text) {
  const msg = text ? `?text=${encodeURIComponent(text)}` : ''
  return `https://wa.me/${SITE.whatsapp}${msg}`
}

// Real Google reviews, copied across word for word from the shop's listing.
export const REVIEWS = [
  {
    text: 'I bring my dog Honey to groomers only to Pet Garden. Always amazing service and quality of haircut. My baby looks amazing.',
    name: 'Виктория Лазаренко',
    initial: 'В',
  },
  {
    text: 'Wide selection of supplies — a great one-stop shop for pet owners. I had a great experience at Pet Garden.',
    name: 'Georgia Christou',
    initial: 'G',
  },
  {
    text: 'We’ve been visiting since 2016 and are extremely satisfied. The staff is well trained and professional — the best in Limassol.',
    name: 'Keti Athanasiou',
    initial: 'K',
  },
]
