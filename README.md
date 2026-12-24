# Blue Player — Website

**Live:** [aynazar-sylyyew-dev.github.io/blueplayer-web](https://aynazar-sylyyew-dev.github.io/blueplayer-web/)

## Features

- Hero with an animated phone mockup (auto-cycling 3 screenshots, pauses for reduced motion)
- 3 showcase sections (Now playing / Track library / Equalizer)
- Theme switcher: System / Light / Dark (persisted in localStorage, applied before first paint)
- 7 languages: English, Русский, Türkçe, Қазақша, O'zbekcha, Кыргызча, Тоҷикӣ
- Used Libraries dropdown with external links
- Legal docs: Privacy Policy, Terms of Service, Disclaimer & DMCA
- Error boundary with a fallback screen and a reload button
- Content Security Policy in production builds
- Scroll reveal animations via IntersectionObserver
- Fully responsive

## Tech Stack

- React 19 + TypeScript
- Vite 8
- Oxlint
- Playwright (smoke tests)
- Pure CSS with CSS variables
- GitHub Pages, deployed by GitHub Actions

## Quick Start

Requires **Node.js 22+** and **npm 10+**.

```bash
npm install
npm run dev        # http://localhost:5173/blueplayer-web/
npm run build      # production build in dist/
npm run preview    # preview production build
npm run lint       # lint with Oxlint
npx playwright install chromium   # once, for the smoke tests
npm run test:e2e   # smoke tests (builds and serves the site itself)
```

## Screenshots

1. Put the six original screenshots into `screenshots-src/` with these names: `now-playing-dark.png`, `now-playing-light.png`, `library-dark.png`, `library-light.png`, `equalizer-dark.png`, `equalizer-light.png`.
2. Run `python scripts/optimize-screenshots.py` (needs `pip install pillow`). It writes WebP files to `public/screenshots/`.
3. Commit the changed files in `public/screenshots/`.

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`: install, lint, smoke tests, build, publish. In **Settings → Pages**, set the source to **GitHub Actions**. Nothing needs to be published by hand.

## Contact

- **Support:** blueplayer.support@gmail.com
- **Developer:** Aýnazar Sylyýew