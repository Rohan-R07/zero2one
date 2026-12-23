# ZERO2ONE — 24-Hour Hackathon Website

Official promotional and registration website for **ZERO2ONE**, a 24-hour in-person national-level hackathon hosted by the Department of CSE-AIML, School of Engineering & Technology (SoET), Sapthagiri NPS University, Bengaluru, in collaboration with **ERROR ZERO Technical Club**.

- **Dates:** Friday, 26 March 2027 – Saturday, 27 March 2027
- **Venue:** Sapthagiri NPS University, #14/5, Hesarghatta Main Road, Chikkasandra, Jalahalli West, Bengaluru – 560057
- **Format:** 24-hour in-person hackathon; teams of 1–4 (solo allowed); open to students and working professionals
- **Shortlisting:** Online shortlist → top 200 participants compete on campus
- **MLH:** 2027 Season member event

Built as a single-page React application with a "Kinetic Zine / Brutalist" visual style — bold typography, hard shadows, sticker/halftone textures, and scroll-driven animations.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 |
| Build tool | Vite 6 |
| Styling | Tailwind CSS 3.4 + custom CSS (`src/styles/global.css`) |
| Backend / Hosting | Firebase Hosting (`zero2one-sample`) |
| Analytics | Firebase Analytics (initialised, no custom events yet) |
| Fonts & icons | Google Fonts (Space Grotesk, Inter, IBM Plex Mono) + Material Symbols |

---

## Getting Started

### Prerequisites

- Node.js 18+ (Node 20 recommended)
- npm 9+
- (For deployment) Firebase CLI — `npm install -g firebase-tools`

### Local development

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (default: http://localhost:5173)
npm run dev
```

### Production build

```bash
# Outputs a static site to dist/
npm run build

# Preview the production build locally
npm run preview
```

---

## Deploying to Firebase Hosting

The project is pre-configured for Firebase Hosting via `firebase.json` and `.firebaserc` (default project: `zero2one-sample`). All routes rewrite to `/index.html`.

```bash
# Log in once
firebase login

# Build and deploy
npm run build
firebase deploy --only hosting
```

To deploy to a different Firebase project, update `.firebaserc` or pass `--project <your-project-id>`.

---

## Project Structure

```
zero 2 one/
├─ index.html              Vite entry HTML (fonts, favicon, root mount)
├─ package.json            Dependencies and scripts
├─ vite.config.js          Vite + React plugin config
├─ tailwind.config.js      Design tokens (colors, typography, spacing, motion)
├─ postcss.config.js       Tailwind + Autoprefixer
├─ firebase.json           Firebase Hosting config (serves dist/)
├─ .firebaserc             Default Firebase project
├─ code.html               Legacy single-file design export (not used by the app)
└─ src/
   ├─ main.jsx             App bootstrap (mounts App, imports Firebase + global CSS)
   ├─ App.jsx              Page composition and shared state
   ├─ firebase.js          Firebase app + Analytics initialisation
   ├─ data/
   │  └─ siteContent.js    Single source of truth for all event copy
   ├─ sections/            Page sections
   │  ├─ Hero.jsx          Hero, live IST clock, sprint timeline, CTAs
   │  ├─ Intro.jsx         Event pillars + hidden stamp
   │  ├─ About.jsx         About the event
   │  ├─ Tracks.jsx        Four hackathon tracks + hidden stamp
   │  ├─ Experience.jsx    Scroll-driven schedule phases + Day 1/Day 2 timetable
   │  ├─ Prizes.jsx        Judging rubric, prizes, rules, sponsor tiers
   │  ├─ Community.jsx     Host, venue, MLH, partners + hidden stamp
   │  ├─ FAQ.jsx           Accordion FAQ
   │  └─ FinalCTA.jsx      Final registration call-to-action
   ├─ components/          Reusable UI and effects
   │  ├─ Navbar.jsx        Sticky nav, scrollspy, mobile menu
   │  ├─ Footer.jsx        Footer links and MLH logo
   │  ├─ RegisterModal.jsx Registration dialog (preview only)
   │  ├─ StampCollector.jsx Scavenger-hunt stamp tracker (3 hidden stamps)
   │  ├─ Preloader.jsx     Boot animation / page intro
   │  ├─ HeroGlyphCanvas.jsx, ConfettiCanvas.jsx   Canvas effects
   │  ├─ Reveal.jsx        Scroll-reveal wrapper
   │  ├─ ScrollProgress.jsx Top scroll progress bar
   │  ├─ PixelDivider.jsx, TickerBar.jsx, Button.jsx,
   │  ├─ DraggableSticker.jsx, MlhTrustBadge.jsx
   ├─ assets/              MLH logos, partner banner, skyline image
   └─ styles/
      └─ global.css        Custom utilities, textures, shadows, animations
```

---

## Editing Content

All event details, tracks, schedules, judging rubric, rules, sponsor tiers, FAQ entries, and navigation links live in:

```
src/data/siteContent.js
```

Update that file to change event dates, venue, schedule, FAQ answers, etc. Section-specific copy and layout live in the corresponding files under `src/sections/`.

### Design tokens

Colors, font families, type scale, spacing (`gutter-*`), and transition timings are defined in `tailwind.config.js`. Custom utility classes (hard shadows, hazard stripes, halftone backgrounds, button/card hover effects) are in `src/styles/global.css`.

---

## Features

- Scroll-driven event schedule with sticky 4-phase progression and Day 1 / Day 2 timetable tabs
- Interactive stamp hunt: three hidden stamps unlock confetti and a "VIP Pass" prompt
- Accessible registration modal (Escape to close, backdrop click, scroll lock, ARIA attributes)
- FAQ accordion, animated judging rubric bars, live Bengaluru IST clock
- Sticky navigation with scrollspy and mobile drawer
- Respects `prefers-reduced-motion` in the heavier animation components

---

## Known Limitations / Before Launch

- **Registration is a front-end preview only.** `RegisterModal` validates required fields via HTML but does not send or store data. It must be connected to a backend (Firebase/Firestore, Cloud Functions, Google Form, or Unstop/Devfolio/Devpost) before accepting real applications.
- **Stamp progress and form state are not persisted** across page reloads (local React state only).
- **Large hero/partner images** (partner banner ≈ 941 KB, skyline ≈ 727 KB) are not yet compressed or lazy-loaded.
- **`src/firebase.js`** initialises Analytics directly; wrap with `isSupported()` if analytics-blocking environments cause errors.
- **`code.html`** is a legacy static design export kept for reference and is not part of the build.

---

## Credits

- **Hosted by:** Department of CSE-AIML, School of Engineering & Technology (SoET), Sapthagiri NPS University
- **In collaboration with:** ERROR ZERO Technical Club
- **Partner / community assets:** Major League Hacking (MLH) 2027 Season, Pure Buttons
- **Built with:** React, Vite, Tailwind CSS, Firebase

---

© 2026–2027 ZERO2ONE. All event details subject to change.
