# CLAUDE.md

Guidance for working in this repository.

## Project

**Rosepoint Capital** — a single-page marketing site for a property management &
real estate firm. It is a custom, high-end design, intentionally *not* a template.
There is no routing and no backend; everything is one scrolling landing page.

## Commands

```bash
npm run dev       # Vite dev server with HMR
npm run build     # tsc -b (type-check) then vite build -> /dist
npm run preview   # serve the production build
npm run lint      # tsc --noEmit (type-check only)
```

Always run `npm run build` before considering a change done — the build runs the
TypeScript project references under strict mode and will fail on unused
locals/params.

## Stack

- Vite 6 + React 18 + TypeScript (strict)
- Tailwind CSS v4 via `@tailwindcss/vite` — **CSS-first config**, no `tailwind.config.js`
- Shadcn UI conventions (not the full CLI registry)
- Framer Motion for animation
- Geist Variable font (`@fontsource-variable/geist`)
- Lucide React for icons

Do not introduce additional UI or CSS frameworks.

## Structure

```
src/
  App.tsx                  # composes the sections in order
  main.tsx                 # React root
  index.css                # Tailwind import + @theme tokens + base layer
  lib/utils.ts             # cn() — clsx + tailwind-merge
  data/site.ts             # nav links + contact constants
  components/
    ui/                    # shadcn-style primitives (button, eyebrow)
    layout/Container.tsx   # max-width + responsive gutters
    motion/Reveal.tsx      # Reveal, RevealGroup, revealItem (scroll choreography)
    brand/Wordmark.tsx     # logo mark + wordmark
    sections/              # one file per page section
```

Page section order (in `App.tsx`):
`Navbar → Hero → Services → Residents → Portfolio → Testimonials → Contact → Footer`

## Conventions

- **Imports** use the `@/` alias (maps to `src/`). Prefer it over relative paths.
- **Styling** is Tailwind utilities only. Reach for tokens, not raw hex, in markup.
- **Design tokens** live in `src/index.css` under `@theme`:
  - `navy-50…950` — brand foundation / dark sections
  - `gold-300…700` — muted refined accent (keep it restrained; never flashy)
  - `paper`, `paper-200`, `paper-300` — warm off-white surfaces
  - Tailwind v4 generates arbitrary numeric spacing (e.g. `h-18`, `pt-30`) from
    `--spacing`; these are valid even though they aren't in the legacy default scale.
- **Buttons** come from `components/ui/button.tsx` (CVA variants:
  `primary | gold | outline | outline-light | ghost | link`). Use `asChild` to
  render an anchor.
- **Animation**: use `Reveal` / `RevealGroup` + `revealItem` for scroll-in
  reveals; use inline `motion` only for one-off hero/entrance choreography. The
  shared easing curve is `[0.22, 1, 0.36, 1]`. All motion must respect
  `prefers-reduced-motion` (handled globally in `index.css`).
- **Section pattern**: each section is a self-contained component with its own
  `id` for anchor nav, a `scroll-mt-18` offset (matches the 72px navbar), an
  `<Eyebrow>` label, and local
  data arrays at the top of the file.

## Accessibility

Maintain semantic landmarks, `aria-*` on interactive controls, focus-visible
rings (defined globally), and the reduced-motion fallback. The mobile menu locks
body scroll while open.

## Content & imagery

Copy should sound like a real, confident property management firm — no buzzwords
or AI-isms. Property photos are Unsplash placeholders on a navy backdrop (so they
degrade gracefully); swap the URLs in the section files for client photography.
