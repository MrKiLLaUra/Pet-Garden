# Pet Garden — Landing Page

Single-page React + Vite site for Pet Garden (Akarnanias 4, Germasogeia,
Limassol, Cyprus): pet shop and grooming salon, family-run since 2016.

One fully scrollable page with anchor navigation: hero, services, story,
gallery, reviews, optional video, FAQ, and contact (form + map). All
illustrations are original inline SVG (`src/components/illustrations/`) —
no icon libraries, no stock photos.

## Everything configurable lives in `src/lib/site.js`

| What | Field |
| --- | --- |
| Phone / email / address / hours | `phone`, `email`, `address`, `hours` |
| WhatsApp number (sticky button + form) | `whatsapp` — digits only, currently the shop landline; replace with the WhatsApp Business mobile if different |
| Facebook / Instagram links | `socials` — **placeholders, set before launch** |
| Google Analytics 4 | `gaId` — replace `G-XXXXXXXXXX` with the real ID; GA only loads after the visitor accepts the cookie banner |
| Video section | `videoUrl` — paste a YouTube link to show the section; empty hides it |

Open/closed badges compute against Cyprus time (`src/lib/hours.js`), so they
are correct for visitors browsing from anywhere.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build    # outputs dist/
npm run preview
```

## Gallery photos (dogs, the shop, the team)

Drop image files into `public/gallery/`, then edit the `FRAMES` array at the
top of `src/sections/Gallery.jsx` — replace any drawn entry with:

```js
{ img: '/gallery/my-photo.jpg', alt: 'Short description', caption: 'Freshly groomed' },
```

Landscape photos around 1000×800px (under ~300 KB) look best. Photos and
drawn scenes can be mixed freely; the postcard frames handle both.

## Contact form

The form opens the visitor's own email app (`mailto:` to `hello@petgarden.cy`)
or WhatsApp (`wa.me`) with the message pre-filled — no backend, nothing sent
silently. For server-side delivery, swap in Formspree or a serverless endpoint
in `src/sections/Contact.jsx`.

## Domain, SSL & hosting

Static site — host anywhere. With **Vercel** (recommended):

1. Import the repo at vercel.com → build command `npm run build`, output `dist`.
   The included `vercel.json` handles fallback routing.
2. Project → **Domains** → add `petgarden.cy` (and `www.petgarden.cy`).
3. At your DNS provider, add the records Vercel shows you
   (an `A` record to `76.76.21.21` and a `CNAME` for `www`, typically).
4. **SSL is automatic** — Vercel provisions and renews a Let's Encrypt
   certificate once DNS resolves; no action needed.

If the final domain is not `petgarden.cy`, update it in: `index.html`
(canonical), `public/sitemap.xml`, `public/robots.txt`.

## Legal pages (GDPR)

`/privacy` and `/cookies` are served from `src/legal/` and linked from the
footer and the cookie banner. They describe exactly what the site does:
no backend, form messages composed in the visitor's own app, analytics only
after consent, Maps/YouTube embeds, hosting logs, and user rights including
the Cyprus DPA. The consent banner requires an active opt-in (no pre-ticked
boxes) and choices can be changed via "Cookie preferences" in the footer.

> Have a legal adviser review both documents before launch — they are written
> for this site's actual behaviour but are not legal advice.

Fonts are self-hosted (`@fontsource`), so no visitor IPs go to Google Fonts.

## Search engines

- `public/sitemap.xml` + `public/robots.txt` ship with the build.
- After launch, add the site in Google Search Console and submit the sitemap.
- LocalBusiness structured data (rating, hours, address) is inlined in
  `index.html`.

## OG / social image

`public/og.png` (1200×630) is rasterized from `public/og.svg`. If you edit
the SVG, re-export the PNG.
