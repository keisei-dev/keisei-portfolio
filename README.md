# Keisei Kondo

Portfolio for Keisei Kondo, a full-stack developer in Vancouver. Dark editorial page: Instrument Serif, Satoshi, a stroke-drawn name, and screenshots of shipped work.

**Live:** [keisei-portfolio.vercel.app](https://keisei-portfolio.vercel.app)

## Stack

| Layer | Tech |
| --- | --- |
| Framework | [Astro](https://astro.build/) 5, static output |
| Language | TypeScript |
| Type | Instrument Serif and IBM Plex Mono via Fontsource, Satoshi self-hosted |
| Icons | [simple-icons](https://simpleicons.org/) |

## Project structure

```
src/
├── pages/index.astro          # page
├── layouts/Base.astro         # document, meta, motion
├── components/                # header, hero, work, about, skills, contact
├── config.ts                  # site links, including the Salon AUBE URL
├── scripts/motion.ts          # name stroke, typed code, reveals, project track
└── styles/global.css          # approved design
public/
├── Keisei_Kondo_Resume.pdf
├── images/                    # project screenshots
└── fonts/                     # Satoshi and the Japanese name subset
```

## Getting started

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # writes dist/
npm run preview    # serves dist/
npm run type-check
```

## Salon AUBE link

The live link is `SALON_AUBE_URL` in `src/config.ts`. It currently points at the sample site. When the English version is ready, change that one constant and replace `public/images/salon-aube.webp`.

## Deployment

Hosted on [Vercel](https://vercel.com). Pushes to the connected GitHub repository deploy on their own. Production is [keisei-portfolio.vercel.app](https://keisei-portfolio.vercel.app). Pull requests get a preview URL.
