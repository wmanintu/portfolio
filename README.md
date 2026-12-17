# Portfolio

Personal portfolio built with Vue 3 + Vite, hosted free on GitHub Pages at
**https://wmanintu.github.io/portfolio/**.

## Local development

```bash
npm install
npm run dev
```

Create a `.env.local` (git-ignored) for optional keys:

```
VITE_MAPBOX_ACCESS_TOKEN=pk....
```

## Deploying

Every push to `master` builds the site and publishes it via
`.github/workflows/deploy.yml`.

One-time setup on GitHub:

1. **Settings → Pages → Build and deployment → Source:** choose **GitHub Actions**.
2. **Settings → Secrets and variables → Actions → New repository secret:**
   `VITE_MAPBOX_ACCESS_TOKEN` = your Mapbox public token (for the map card).
