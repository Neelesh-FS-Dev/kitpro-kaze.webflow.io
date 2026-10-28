# Kaze

A React build of the Kaze architecture-studio website template. Every page, animation and
responsive layout from the original static site is kept; the original files live in `legacy/`.

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the Vite development server. |
| `npm run build` | Creates the production build in `dist/`. |
| `npm run preview` | Serves the production build locally. |
| `npm run lint` | Runs ESLint (React hooks and fast-refresh rules included). |
| `npm test` | Runs the unit tests (Vitest). |
| `npm run format` | Formats the source with Prettier. |

## Project structure

```
src/
  main.jsx                 Entry point: starts smooth scrolling and mounts the router
  App.jsx                  Routes, anchor handling and scroll reset between pages
  pages/                   One component per route (home, instructions, licenses, style guide, changelog, 404)
  components/
    layout/                Navbar (menu overlay), SiteFooter, PageRoot (starts a page's interactions)
    home/                  One component per home-page section
    common/                Slider (concept carousel) and SplineScene (3D scene)
  animations/
    interactions.json      Every interaction from the original site, normalised into plain data
    engine.js              Plays the interactions: scroll, hover, click and load triggers, text splits
    philosophy.js          The bending line and rotating blocks in the philosophy section
    values.js              Converts stored values into GSAP values
    breakpoints.js         Breakpoints used to pick the right interaction variant
    sceneRegistry.js       Lets the engine wait for 3D scenes to load
  lib/smoothScroll.js      Lenis smooth scrolling, synced with GSAP, and anchor scrolling
  hooks/usePageMeta.js     Title, description and robots tags per page
  config/site.js           Site-specific links (studio URL, social links)
  styles/                  kaze.css (layout and typography), lenis.css, motion.css (hides elements until they animate)
public/images/             Every image used by the site
legacy/                    The original static site, kept unchanged for reference
```

## Animations

The original site described its interactions in its publishing platform's runtime format. Those interactions were
extracted once and stored in `src/animations/interactions.json`, so the React app plays the same
timelines with GSAP:

- **Scroll** interactions scrub a timeline with ScrollTrigger, as before.
- **Hover** and **click** interactions play, reverse or toggle a timeline (the menu, buttons and service accordions).
- **Load** interactions play when the page is ready.
- **Text splits** animate letters or words, using GSAP's SplitText.
- **Breakpoint variants**: some interactions only run on certain screen widths. The engine rebuilds when the breakpoint changes.
- **3D scene**: the Spline scene on the counting section is tweened by scroll, using the same object and values as before.

The GSAP (3.15.0) and Lenis (1.3.4) versions match the original site, so motion timing is unchanged.

## Responsiveness

The layout CSS (`src/styles/kaze.css`) is the original stylesheet, with its media queries for desktop,
tablet and mobile unchanged. The site was checked at 390px, 820px and 1440px widths against the
original, comparing element positions, sizes, opacity and transforms through scroll.

## Configuration

Set the studio link in `src/config/site.js`. It is currently a placeholder (`'#'`) for the
"Explore Kaze" button and the studio credit in the footer.

## Legacy site

`legacy/` holds the original static export (HTML, CSS, JS and images), kept as it was so the
conversion can be checked against it. It is not part of the React build.
