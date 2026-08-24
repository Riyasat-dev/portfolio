# Riyasat Ali — Portfolio

A single-page, cinematic dark portfolio built with React 19 + Vite, featuring a
React Three Fiber 3D hero scene, glassmorphism, and Framer Motion / GSAP
animation.

## Run it locally

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview   # preview the production build locally
```

> This project was written in an environment without internet access, so
> `npm install` has not been run or verified here. Run it locally and fix any
> dependency-resolution issues that come up — see "Known gaps" below.

## Editing content

All editable content lives in `src/data/`:

- `site.js` — nav links, hero stats, tech badges, social links, contact info
- `skills.js` — skill category cards
- `projects.js` — project showcase cards (add real `liveUrl` / `githubUrl`)
- `services.js` — "What I Can Build" cards
- `experience.js` — timeline entries

## Known gaps to address

- **Dependencies were never installed/built in this environment** (no network
  access here) — run `npm install` and `npm run build` yourself and fix
  anything that surfaces.
- **`resume.pdf`** — the About section's "Download CV" button links to
  `/resume.pdf`; add that file to `public/` or update the link.
- **Placeholder URLs** — social links and project `liveUrl`/`githubUrl` in
  `src/data/` are placeholders (`#` or example links). Replace with your real
  URLs.
- **Project preview images** — project cards currently show an icon
  placeholder instead of a screenshot. Add real images to `src/assets/` and
  reference them in `src/data/projects.js` if you want visuals there.

## Structure

```
src/
  assets/            portrait photo, icon sprite
  components/
    Navbar/  Hero/  About/  Skills/  Projects/
    Experience/  Services/  Contact/  Footer/
    CustomCursor/  ThreeScene/
  data/              editable content arrays
  hooks/             useReducedMotion, useIsTouchDevice, useScrolled, useWebGLSupport
  App.jsx
  main.jsx
  index.css          design tokens + global styles
```
