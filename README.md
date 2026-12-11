# Remy Ngatia · Work portfolio

React + Vite + Motion site built from the "Remy Portfolio" Figma prototype.

- `npm install` then `npm run dev` to work on it locally
- `npm run build` for a production build in `dist/`
- `Dockerfile` builds the site and serves it with nginx (used by Coolify)

Content lives in `src/data/content.ts`. Replace the placeholder links in `LINKS`
(email, LinkedIn, YouTube, CV) and the `[Add …]` notes with real copy.

## Live

- Modern: https://thashiznitt.github.io/work-portfolio/
- 90s edition: https://thashiznitt.github.io/work-portfolio/90s

Every push to `main` deploys to GitHub Pages via `.github/workflows/pages.yml`.
