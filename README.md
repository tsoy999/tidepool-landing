# Tidepool — landing page

A landing page for a fictional app that shows cold-water swimmers when the sea is right for a swim.
Portfolio demo: the product, the beaches and the tide data are made up.

**Live demo:** [add your Vercel link here]

![Screenshot](./public/screenshot.png)

## What's inside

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

Push the repo to GitHub, then import it at [vercel.com/new](https://vercel.com/new). No settings needed.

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
