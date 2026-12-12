# Hsu Hnin Htet · Portfolio

A personal portfolio for a **Web Developer** (3+ years of experience, Mandalay, Myanmar),
built with **React + Vite** in a **Dark Lavender "Soft Creative"** design system —
bg `#292633`, lavender `#DCD2F5`, purple `#9B85C5`, text `#FAF8F3`, muted `#BDB5C9` —
with rounded cards, subtle glass effects, gentle animations and accessible UI.

> Dark Lavender is the default theme. A light theme is still available via the
> navbar toggle (the choice is remembered in `localStorage`).

## Deployment

The site is a static build (`dist/`) with hash-based anchors only — no server
routing needed, so it works on any static host out of the box.

**Option A — GitHub + Netlify/Vercel (auto-redeploy on every push):**

1. Create a new **empty** repository on [github.com/new](https://github.com/new) (e.g. `hsu-portfolio`), no README.
2. Push this project:
   ```bash
   git remote add origin https://github.com/<your-username>/hsu-portfolio.git
   git push -u origin main
   ```
3. Go to [netlify.com](https://netlify.com) (or [vercel.com](https://vercel.com)) → **Add new site → Import from Git** → pick the repo.
4. Build settings are auto-detected from `netlify.toml` (command `npm run build`, publish `dist`). Click **Deploy** — done!
5. Every future `git push` redeploys automatically.

**Option B — instant, no account setup:**

Drag the `dist/` folder onto [app.netlify.com/drop](https://app.netlify.com/drop) — live in ~30 seconds.

## Quick start

```bash
npm install
npm run dev      # local dev server
npm run build    # production build → dist/
npm run preview  # serve the production build
```

## What's inside

| Section | Highlights |
| --- | --- |
| Hero | Availability badge, "Hi, I'm Hsu Hnin Htet.", Web Developer + experience/location meta, GitHub/LinkedIn links, syntax-highlighted `about-me.jsx` code card |
| About | Profile card with quick facts, intro copy, "how I work" cards |
| Skills | 9 category cards — Frontend, UI Libraries, State & APIs, Backend, Web Craft, Tools, AI-Assisted Development (Cline, Claude Code, Codex), Testing & Documentation, Currently Learning (Java, Networking, ITPEC IP & FE) |
| Experience | Timeline — Web Development Intern → Junior Web Developer at Kumo Solutions, Mandalay (Jul 2023 → Present) |
| Education & Certifications | Education (English major · Yadanabon University, awaiting Final year), Professional Certifications (4 real certificates with links & thumbnails), Languages (EN · JP N3 exam taken, learning N2) |
| Projects | 4 alternating cards (NxMap, NxStart, Blue Onion, NxPlan) with **real product screenshots** (public/projects/) |
| Contact | Email / LinkedIn / GitHub cards + validated form (name, email, subject, message) that composes an email via `mailto:` |

**Technical features**

- Dark-by-default theme with `localStorage` persistence and no flash on load
- Scroll-reveal + scrollspy via `IntersectionObserver` (no scroll listeners)
- `prefers-reduced-motion` respected everywhere; animations use only `transform`/`opacity`
- Semantic HTML, skip link, focus-visible rings, `aria` labels, linked form errors
- No animation or icon libraries — hand-rolled inline SVG icons (tiny bundle)
- Single source of truth for content: `src/data/content.js`

## Project structure

```
src/
├── main.jsx               # entry, global styles
├── App.jsx                # layout + theme state
├── data/content.js        # ★ ALL text & data — edit me
├── hooks/
│   ├── useTheme.js        # dark-default light/dark toggle
│   └── useScrollSpy.js    # active nav link
└── components/
    ├── Icon.jsx           # inline SVG icon set
    ├── Reveal.jsx         # scroll-in wrapper
    ├── SectionHeading.jsx # numbered eyebrow + title
    ├── Navbar / Hero / About / Skills / Experience
    ├── Education / Projects / ProjectCard / ProjectVisual
    ├── Contact / Footer
    └── visuals/           # 4 hand-drawn SVG previews
```

## Make it yours (checklist)

Everything personal lives in **`src/data/content.js`** — search for `TODO`:

1. **Contact links** — done: email (`hsuhninhtet.main@gmail.com`), LinkedIn and
   GitHub (`hsuhninhtet-dev`) are all live in the hero, contact cards and footer
2. **Education & Certifications** — done: English major at Yadanabon University
   (awaiting the Fourth/Final year), four real certificates — FairWay Technology ×2
   and freeCodeCamp ×2 — with credential IDs, thumbnails and verification links.
   Japanese: N3 exam completed (result pending), now studying for N2
3. **Projects** — descriptions and contributions for NxMap, NxStart, Blue Onion and
   NxPlan are real; **real product screenshots** are wired in from
   `public/projects/` (nxmap.png · nxstart.png · nxplan.png · blueonion.png).
   Still optional: add `links.live` / `links.github` URLs — buttons appear
   automatically when set
4. **Project screenshots** — when available, render an `<img>` in `ProjectCard.jsx`
   instead of `ProjectVisual` (the "illustrative preview" tag is in the same file)
5. Optional: swap the `hsu.dev` brand text in `Navbar.jsx` and the `H` mark

> **Company note:** the experience timeline shows **Kumo Solutions** (with the
> owner's approval). Internal project details are kept out of the portfolio —
> project cards describe the products, not the client work behind them.

## Design system

Colors, radii, shadows, fonts and motion curves live in `src/styles/tokens.css`
as CSS custom properties, with a `[data-theme='dark']` block that carries the
Dark Lavender identity. Type pairing: **Fraunces** (display serif) ·
**Karla** (body) · **JetBrains Mono** (labels/code).

Deploy the `dist/` folder to any static host (Vercel, Netlify, GitHub Pages).

