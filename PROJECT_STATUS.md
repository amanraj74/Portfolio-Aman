# PROJECT_STATUS.md

> Live snapshot of the **Aman Jaiswal — Personal Portfolio Website**.

---

## Project Name

**Aman Jaiswal — Personal Portfolio Website** (`portfolio-v2`, React + Vite)
- Repo root: `D:\python code\project web\1_project`
- Remote: `https://github.com/amanraj74/Portfolio-Aman.git`
- Live URL: `https://portfolio-aman-sigma-one.vercel.app/`

---

## Current Architecture

- **Frontend**: React 18 + React Router 6 (`HashRouter`) + Framer Motion 11 + Lenis 1.1
- **Build**: Vite 5 (`npm run build` -> `dist/`)
- **Styling**: CSS custom properties (`tokens.css` + `global.css`), dark default with light toggle + FOUC prevention + `@media print` resume styling
- **SEO & Metadata**: Full Open Graph, Twitter Card, JSON-LD `Person` schema, `robots.txt`, `sitemap.xml`
- **Hosting**: Vercel (`vercel.json`)

---

## Completed Features

- [x] Synced content with December 2026 CV (`public/resume.pdf` replaced with `Aman_Jaiswal_CV_latest.pdf`)
- [x] Flagship 2x2 project showcase on Home with bespoke inline SVG domain artwork, award badges, and verified metrics/GitHub links
- [x] Interactive category filter tabs (`All`, `LLM & Agents`, `ML & Fraud`, `Deep Learning`, `Systems & Quant`) on `/projects` with Framer Motion `layoutId` indicator
- [x] Core Experience (Jilo Health, VLED Lab IIT Ropar, Annam.ai IIT Ropar, Infosys Springboard) + Additional Experience & Programs section on `/resume`
- [x] 7-domain Technical Skills Matrix replacing percentage bars, matching the latest PDF verbatim
- [x] Updated Education (BSc Computer Applications at Ranchi University 2023-2027; Major in AI at IIT Ropar 2025-2026) and 10 Awards & Achievements
- [x] One-click Copy Email buttons on `/resume` and `/contact`
- [x] Web3Forms contact form (`VITE_WEB3FORMS_KEY`) with validation and honeypot
- [x] Accessibility & UX polish: skip-to-content link, scroll-to-top on route change, WCAG AA `--text-3` contrast tokens, native text cursor on form fields, cursor mouseleave handling, shared `<Icon>` component
- [x] `public/robots.txt`, `public/sitemap.xml`, JSON-LD `Person` schema, and FOUC-free theme script
- [x] Print-friendly stylesheet for `/resume`

---

## Deployment Status

- Local production build verified (`npm run build` succeeded).
- Changes are local in `D:\python code\project web\1_project` and not yet committed/pushed to `origin/main`.

---

## Known Notes

- Phone number is intentionally omitted from public web pages for privacy and remains inside the downloadable `public/resume.pdf`.
- A duplicate stale clone exists at `D:\my work\1_project` (`HEAD` at `efff5f1`). Use `D:\python code\project web\1_project` as the canonical repository.

---

## Last Updated

- **2026-12-28** — Full industry-level portfolio refresh synced with latest December 2026 resume PDF.
