# Pet Garden — Landing Page

React + Vite single-page site for Pet Garden (Limassol, Cyprus).

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Hosting + domain setup guidance

This site is a static SPA and can be hosted on most platforms.

- **Vercel (recommended)**:
  - Import the repo into Vercel
  - Build command: `npm run build`
  - Output directory: `dist`
  - Add your domain in Vercel → Project → Domains
  - Point DNS to Vercel (they’ll show the exact records)

- **Netlify**:
  - Build command: `npm run build`
  - Publish directory: `dist`
  - Add domain in Site settings → Domain management

## Contact form

The contact form currently submits via `mailto:` to `hello@petgarden.cy`.
If you prefer, swap it to a form backend (Formspree, Netlify Forms, a serverless endpoint, etc.).
