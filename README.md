# Pale Grain — Photography Portfolio

**Live site:** [palegrain.netlify.app](https://palegrain.netlify.app)

A personal photography portfolio and booking site built to showcase film-inspired documentary work across the Canadian landscape, with an integrated portrait session offering.

## Tech Stack

- **React 19** — component-based UI with client-side routing via React Router
- **Vite 5** — fast development server and production bundler
- **Tailwind CSS v4** — utility-first styling with custom design tokens
- **Python + pillow-heif** — batch conversion pipeline for HEIF/RAW camera exports to web-optimized JPG

## Features

- Masonry photo gallery with click-to-open lightbox and keyboard navigation
- Scroll-triggered promotional popup with session-based dismissal
- Fully responsive — mobile hamburger nav, adaptive grid layouts
- Intersection Observer scroll-reveal animations throughout
- Framed photo presentation aesthetic across all pages
- Integrated portrait session pricing with first-session discount offer
- Deployed on Netlify with SPA routing via `netlify.toml`

## Getting Started

```bash
npm install
npm run dev
```

## Photo Conversion

To convert new HEIF photos from the `photos/` folder to JPG:

```bash
python scripts/convert-photos.py
```

## Deployment

Deployed on Netlify. Every push to `main` triggers an automatic redeploy.

```bash
npm run build   # builds to /dist
```
