# Portofolio

Personal portfolio of Derick Amadeus Budiono — live at [derickamadeus.me](https://derickamadeus.me).

Built with Next.js (static export), TypeScript and [Motion](https://motion.dev), in a bold red/black/white comic-menu style: ransom-note headings, slanted panels, halftone dots and snappy animations.

Big lettering uses the fan-made *Persona 5 Menu Font Prototype* (`src/app/fonts/`), set in capitals with digits falling back to Anton for legibility. Body text uses Barlow.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
npm run preview    # serve ./out locally
```

## Edit content

All text — profile, skills, experience, achievements, projects and contacts — lives in
[`src/data/portfolio.ts`](src/data/portfolio.ts). The page updates from there; no component changes needed.

## Deploy

Pushing to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the site and publishes `./out` to GitHub Pages.

One-time setup: in the repo's **Settings → Pages**, set **Source** to **GitHub Actions**, and keep the custom domain set to `derickamadeus.me`.
