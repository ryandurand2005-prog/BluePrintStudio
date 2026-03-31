# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start Vite dev server
npm run build    # Production build
npm run preview  # Preview production build locally
npm run lint     # ESLint (zero warnings allowed — max-warnings 0)
```

No test framework is configured.

## Tech Stack

- **React 18 + Vite 5** — SPA, ES modules (`"type": "module"`)
- **Tailwind CSS 3** — utility styling with custom design tokens in `tailwind.config.js`
- **Framer Motion 11** — all animations (entrance, scroll-triggered, layout)
- **Three.js + React Three Fiber + Drei** — 3D scenes, lazy-loaded via `React.lazy()` + `Suspense`

## Architecture

Single-page marketing site. `App.jsx` renders a `LoadingScreen` (1.8 s), then a fixed `Navbar` and a sequence of full-page sections: Hero → About → Portfolio → Services → Process → Testimonials → Contact → Footer.

**Navigation** uses `<section id="...">` anchors with smooth scroll — no router.

**3D scenes** are code-split:
- `HeroScene.jsx` — monitor mockup with particle field, blueprint grid, mouse-reactive rotation
- `MeshWave.jsx` — sine-wave deforming plane + floating wireframe orbs (Services background)

**Animations** follow a consistent pattern:
- `useInView` from Framer Motion triggers entrance animations (`once: true`)
- Staggered children via `variants` with `staggerChildren` on container
- Mouse position tracked in Hero for 3D parallax

**State** is local React state only — no Context or external store. The contact form (`Contact.jsx`) logs to console; there is no backend.

## Design System

Custom Tailwind utilities defined in `src/index.css`:
- `.text-gradient` — blue-to-sky gradient text
- `.glass` / `.glass-dark` — glassmorphism (backdrop blur)
- `.glow-blue` / `.glow-blue-sm` — blue box shadows
- `.card-hover` — lift on hover
- `.section-padding` — responsive section padding
- `.blueprint-grid-bg` — repeating grid pattern

Color palette lives in `tailwind.config.js`: navy (`#0F172A`, `#1E293B`, `#334155`) and accent blue (`#2563EB`, `#3B82F6`, `#38BDF8`).

## Data

All content (portfolio projects, services/pricing, testimonials, process steps) is hardcoded as static arrays inside their respective components — no API calls or external data sources.
