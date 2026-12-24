# Tidepool — landing page

A landing page for a fictional app that shows cold-water swimmers when the sea is right for a swim.
Portfolio demo: the product, the beaches and the tide data are made up.

**Live demo:** https://tsoy999.github.io/tidepool-landing/

![Screenshot](./public/screenshot.png)

## Pages

| Page | What it shows |
|---|---|
| [Landing](https://tsoy999.github.io/tidepool-landing/) | Interactive SVG tide chart, waitlist form with validation |
| [Ops dashboard](https://tsoy999.github.io/tidepool-landing/dashboard/) | Activity chart with hover, sortable/filterable table, role-based editing (Admin / Viewer) |
| [Store](https://tsoy999.github.io/tidepool-landing/shop/) | Catalogue with category filter, search and sorting, cart drawer, checkout with validation |

## What's inside (landing)

- **Interactive tide chart in the hero.** Drag along the day to see tide height, water temperature and waves.
  Hours that are good for a swim are highlighted. Hand-built SVG, no chart library.
- **Waitlist form with validation.** Inline errors written in plain language, accessible error messages
  (`aria-invalid`, `aria-describedby`), loading and success states.
- **Accessibility.** Keyboard navigation, visible focus, skip link, `prefers-reduced-motion` respected,
  screen-reader text for the chart and live readouts.
- **Performance.** Statically prerendered, fonts self-hosted, no images above the fold.
- **Responsive** from 360 px phones up to wide desktops.

## Stack

Next.js (App Router) · React · TypeScript · Tailwind CSS v4 · Motion · Fontsource

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy

Pushing to `main` builds a static export and publishes it to GitHub Pages via `.github/workflows/deploy.yml`.

## Project structure

```
app/
  layout.tsx       fonts, metadata
  page.tsx         page sections
  globals.css      theme tokens, scrubber styles
components/
  TideScrubber.tsx interactive tide chart
  SignupForm.tsx   waitlist form
lib/
  tide.ts          simulated tide, temperature and wave model
```
