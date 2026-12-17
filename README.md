# Portfolio

Personal portfolio built with Vue 3 + Vite, hosted free on GitHub Pages at
**https://wmanintu.github.io/portfolio/**.

## Local development

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
```

Copy `.env.example` to `.env.local` and add your Mapbox token (the map in the
contact section is hidden without it).

**Work on the site** with live reload at http://localhost:5173:

```bash
npm run dev
```

**Check exactly what will go live** before you push: this builds the
production version and opens it at http://localhost:4173/portfolio/, the same
path GitHub Pages uses:

```bash
npm run preview:prod
```

Stop either one with `Ctrl+C`.

### Security updates

`npm audit` lists known vulnerabilities in the packages; `npm audit fix`
applies safe updates. GitHub's Dependabot also flags them on the repository.

## Deploying

Every push to `master` builds the site and publishes it via
`.github/workflows/deploy.yml`.

One-time setup on GitHub:

1. **Settings → Pages → Build and deployment → Source:** choose **GitHub Actions**.
2. **Settings → Secrets and variables → Actions → New repository secret:**
   `VITE_MAPBOX_ACCESS_TOKEN` = your Mapbox public token (for the map).
