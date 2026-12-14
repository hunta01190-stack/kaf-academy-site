# KAF Academy Website

Next.js site for KAF Academy — kids inline skating lessons in Suwanee, Johns Creek, and Alpharetta, GA.

- `/` — one-page site (programs, schedule, locations, FAQ)
- `/trial` — redirects to the contact section (trial classes are no longer offered)

## Run locally

Requires Node.js 20+.

```bash
npm install
npm run dev
```

Open http://localhost:3000. The site does not need any environment variables to run.

## Build for production

```bash
npm run build
npm start
```

## Images

- `public/kaf-logo.png` — 512px logo (replace with an SVG when available)
- `public/Images/hero.jpg` — hero photo, compressed. Keep new photos under ~500 KB.
- Hero slider photos are listed in `app/slides.js`. Add a photo to `public/Images/` and one line there; with two or more photos the slider rotates automatically.
