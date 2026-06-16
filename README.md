# Rosepoint Capital — Landing Page

A premium single-page marketing site for a property management & real estate
firm. Built as a custom, high-end design rather than a template.

## Stack

- **Vite + React + TypeScript** (strict)
- **Tailwind CSS v4** via `@tailwindcss/vite` (CSS-first `@theme` tokens)
- **Shadcn UI** conventions (`Button`, `cn` util, `components/ui`)
- **Framer Motion** for scroll reveals & entrance choreography
- **Geist Variable** font (`@fontsource-variable/geist`)
- **Lucide React** icons

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check + production build to /dist
npm run preview  # preview the production build
```

## Design system

Defined in [`src/index.css`](src/index.css) under `@theme`:

- **Navy** (`navy-50…950`) — brand foundation and dark sections
- **Gold** (`gold-300…700`) — a muted, refined accent (not flashy yellow)
- **Paper** — warm off-white surfaces

## Page structure

A single landing page composed of focused sections (in `src/components/sections/`):

`Navbar → Hero → Services → Approach → Portfolio → Testimonials → Contact → Footer`

Each section earns its place in the brand story — credibility, capability,
philosophy, proof, process, and conversion — rather than following a generic
template formula.

## Notes

- Fully responsive and mobile-first, with an accessible mobile menu, focus-visible
  rings, semantic landmarks, and `prefers-reduced-motion` support.
- Property imagery is loaded from Unsplash; swap the URLs in the section files for
  the client's real photography. Image containers sit on a navy background so they
  degrade gracefully if an image fails to load.
