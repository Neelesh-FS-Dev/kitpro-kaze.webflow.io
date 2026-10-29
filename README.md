# Kaarkhanaa

The website of Kaarkhanaa, a founder-led interior design studio in Gurgaon, built as a React application. It was
ported from the Kaze architecture template, so its layout, motion and responsive behaviour come from that template.
The original static template lives in `legacy/`.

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

## Pages

| Route | Page |
| --- | --- |
| `/` | Home: hero, about, philosophy, concept, services, studio figures, awards, projects, call to action |
| `/about` | Founder, mission and vision, design philosophy, journey, what sets the studio apart |
| `/projects` | Portfolio with category filters, one card per project |
| `/projects/:slug` | Project detail: overview, goals, challenge and solution, materials, gallery, before and after, testimonial |
| `/services` | The six services with their process, deliverables and timelines, and how the studio works |
| `/contact` | Enquiry form and studio details |
| `/instructions`, `/style-guide`, `/licenses`, `/changelog` | Utility pages |

## Project structure

```
src/
  main.jsx                 Entry point: starts smooth scrolling and mounts the router
  App.jsx                  Routes, anchor handling and scroll reset between pages
  pages/                   One component per route
  components/
    layout/                Navbar (menu overlay), SiteFooter, PageRoot (starts a page's interactions)
    home/                  One component per home-page section
    common/                Slider, SplineScene (3D scene), StudioCta (closing call to action)
  data/
    projects.js            The 12 projects: copy, categories, galleries and images
    studio.js              About, services, how we work, contact details and social links
  animations/
    interactions.json      The motion of the original template, normalised into plain data
    engine.js              Plays the interactions: scroll, hover, click and load triggers, text splits
    philosophy.js          The bending line and rotating blocks in the philosophy section
    values.js              Converts stored values into GSAP values
    breakpoints.js         Breakpoints used to pick the right interaction variant
    sceneRegistry.js       Lets the engine wait for 3D scenes to load
  lib/
    smoothScroll.js        Lenis smooth scrolling, synced with GSAP, and anchor scrolling
    photo.js               Builds sized Unsplash image URLs from photo ids
  hooks/usePageMeta.js     Title, description and robots tags per page
  config/site.js           Site-specific links (main call to action, social profiles)
  styles/                  kaze.css (template layout and typography), pages.css (content pages),
                           lenis.css, motion.css (hides elements until they animate)
public/images/             Images still used by the site (icons and the favicon set)
legacy/                    The original Kaze template, kept unchanged for reference
```

## Editing the content

- **Projects**: add or change a project in `src/data/projects.js`. Each project needs a unique `slug`; the listing
  and the detail page are generated from it. Images are Unsplash photo ids, turned into URLs by `src/lib/photo.js`.
- **Services, about, contact**: edit `src/data/studio.js`.
- **Home page**: the copy and images are in the section components in `src/components/home/`.
- **Links**: the main call to action and social profiles are in `src/config/site.js`.

The enquiry form on `/contact` opens a pre-filled email to the studio. It has no server behind it.

## Animations

The motion comes from the Kaze template. Its interactions were extracted once and stored in
`src/animations/interactions.json`, so the React app plays the same timelines with GSAP:

- **Scroll** interactions scrub a timeline with ScrollTrigger.
- **Hover** and **click** interactions play, reverse or toggle a timeline (the menu, buttons and service accordions).
- **Load** interactions play when the page is ready.
- **Text splits** animate letters or words, using GSAP's SplitText.
- **Breakpoint variants**: some interactions only run on certain screen widths. The engine rebuilds when the breakpoint changes.
- **3D scene**: the Spline scene on the studio figures section is tweened by scroll.

The GSAP (3.15.0) and Lenis (1.3.4) versions match the template, so motion timing is unchanged.

## Responsiveness

The layout CSS (`src/styles/kaze.css`) keeps the template's media queries for desktop, tablet and mobile. The
content pages in `src/styles/pages.css` use a single 16px gutter on phones and a wider one from 768px.

## Image credits

Every photograph on the site is loaded from [Unsplash](https://unsplash.com) and is free to use under the
[Unsplash License](https://unsplash.com/license). Credit is appreciated but not required. The source site does not
name the photographers, so the credits below list the Unsplash photo ids in use. Open
`https://images.unsplash.com/<photo id>` or search Unsplash for the id to find the photographer.

| Photo id | Used on |
| --- | --- |
| `photo-1618221195710-dd6b41faaea6` | Hero, Projects, The Quiet House |
| `photo-1600210492486-724fe5c67fb0` | Hero card, Aravalli Villa |
| `photo-1600607687939-ce8a6c25118c` | About, Aravalli Villa gallery |
| `photo-1573496359142-b8d87734a5a2` | Founder portrait |
| `photo-1616486338812-3dadae4b4ace` | Concept, Residential service, The Quiet House gallery |
| `photo-1600566753086-00f18fb6b3ea` | Concept, Custom Furniture service, The Quiet House gallery |
| `photo-1631679706909-1844bbd07221` | Concept slider, The Quiet House gallery |
| `photo-1604014237800-1c9102c219da` | Concept slider, Commercial service, The Glass Office |
| `photo-1556228453-efd6c1ff04f6` | Concept slider, Renovation service, Marigold Apartment |
| `photo-1616594039964-ae9021a400a0` | Navigation menu, The Quiet House gallery |
| `photo-1497366754035-f200968a6e72` | Projects, Northbridge HQ |
| `photo-1600585152220-90363fe7e115` | Projects, Sea Breeze Duplex |
| `photo-1600121848594-d8644e57abab` | Space Planning service, Heritage Revival |
| `photo-1567016432779-094069958ea5` | Turnkey Execution service, Atelier Saanjh |
| `photo-1583847268964-b28dc8f51f92` | Banyan Court |
| `photo-1524813686514-a57563d77965` | Contact map |
| `photo-1615875605825-5eb9bb5d52ac` | Lumen Penthouse, Aravalli Villa gallery |
| `photo-1559925393-8be0ec4767c8` | Terracotta Cafe |
| `photo-1505691938895-1758d7feb511` | The Linden Home |
| `photo-1503174971373-b1f69850bded` | The Quiet House, before |

The other photo ids used in the project galleries are listed in `src/data/projects.js`.

## Licences

The photographs, the 3D scene and the fonts and icons are listed on the `/licenses` page of the site.
