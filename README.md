# Keisei Kondo

Portfolio for Keisei Kondo, a full-stack developer in Vancouver. One dark page: Instrument Serif headings, a stroke-drawn name, Satoshi body text, and screenshots of shipped work.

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
├── pages/index.astro       # the page
├── layouts/Base.astro      # document shell, meta, and motion
├── components/             # header, hero, work, about, skills, contact, footer
├── config.ts               # site title, description, and outbound links
├── data/profileCode.ts     # hero keisei.ts tokens
├── scripts/motion.ts       # name stroke, typed code, reveals, project track
└── styles/global.css
public/
├── Keisei_Kondo_Resume.pdf
├── favicon.svg
├── favicon.ico
├── og.png
├── images/                 # project screenshots
└── fonts/                  # Satoshi and the Japanese name subset
```

## Getting started

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # writes dist/
npm run preview    # serves dist/
npm run type-check
```

## Deployment

Hosted on [Vercel](https://vercel.com). Pushes to the connected GitHub repository deploy on their own. Production is [keisei-portfolio.vercel.app](https://keisei-portfolio.vercel.app). Pull requests get a preview URL.
