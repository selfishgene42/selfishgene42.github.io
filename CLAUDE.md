# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal portfolio website for Rafdy Amestira, hosted via GitHub Pages at `selfishgene42.github.io`. Built with React + Vite. Originally based on the iPortfolio Bootstrap template (archived in `_archive/`).

## Development

```bash
npm run dev      # Start dev server (http://localhost:5173)
npm run build    # Production build to dist/
npm run preview  # Preview production build
```

No test suite. No linter configured.

## Architecture

Single-page React app with component-per-section design. No router — sections are navigated via anchor links and smooth scroll.

- **`src/main.jsx`** — Entry point. Imports Bootstrap CSS, AOS CSS, and custom styles.
- **`src/App.jsx`** — Layout shell. Initializes AOS animations via `useEffect`.
- **`src/components/`** — One component per page section: `Header`, `Hero`, `About`, `Resume`, `Projects`, `Contact`, `Footer`, `BackToTop`. Reusable sub-components: `SectionTitle`, `ResumeItem`, `ProjectCard`.
- **`src/data/`** — Content separated from UI. `resumeData.js` (education + experience arrays), `projectsData.js` (project cards), `navLinks.js` (navigation items).
- **`src/hooks/`** — Custom hooks: `useTyped` (wraps typed.js for hero animation), `useScrollSpy` (tracks active nav section on scroll).
- **`src/styles/style.css`** — Global custom CSS (migrated from the original template). All icon selectors target `svg` (react-icons renders SVGs, not `<i>` tags).
- **`public/img/`** — Static images served as-is by Vite.

## Key details

- All icons use `react-icons` (Boxicons via `react-icons/bi`, Font Awesome via `react-icons/fa`). No icon CDNs or vendored icon CSS.
- Bootstrap is CSS-only (no Bootstrap JS) — used for the grid system and utility classes.
- `typed.js` and `aos` are integrated via React hooks, not jQuery.
- Hero typing strings are configured in `src/components/Hero.jsx`.
- Deployment: GitHub Actions workflow (`.github/workflows/deploy.yml`) builds and deploys to GitHub Pages on push to `main`. In GitHub repo Settings > Pages, source must be set to "GitHub Actions".
