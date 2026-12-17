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
VITE_SPOTIFY_WORKER_URL=https://portfolio-spotify.<your-subdomain>.workers.dev
```

## Deploying

Every push to `master` builds the site and publishes it via
`.github/workflows/deploy.yml`.

One-time setup on GitHub:

1. **Settings → Pages → Build and deployment → Source:** choose **GitHub Actions**.
2. **Settings → Secrets and variables → Actions → New repository secret:**
   `VITE_MAPBOX_ACCESS_TOKEN` = your Mapbox public token (for the map card).
3. **Settings → Secrets and variables → Actions → Variables → New repository variable:**
   `VITE_SPOTIFY_WORKER_URL` = the address of the Spotify Worker (below).

## Spotify card (Cloudflare Worker)

The Spotify card shows the last song played. Reading it needs a Spotify
client secret, which must never be put in the website (anyone can read the
site's code). A small Cloudflare Worker in `spotify-worker/` holds the keys
and returns only the song name, artist and cover. Cloudflare's free plan
covers it.

1. Create a free account at https://dash.cloudflare.com/sign-up.
2. In a terminal:

   ```bash
   cd spotify-worker
   npx wrangler login
   npx wrangler secret put SPOTIFY_CLIENT_ID
   npx wrangler secret put SPOTIFY_CLIENT_SECRET
   npx wrangler secret put SPOTIFY_REFRESH_TOKEN
   npx wrangler deploy
   ```

   Wrangler asks for each value when you run `secret put`. `deploy`
   prints the Worker's address, such as
   `https://portfolio-spotify.<your-subdomain>.workers.dev`.
3. Save that address as the `VITE_SPOTIFY_WORKER_URL` repository variable
   (step 3 under Deploying), then re-run the deploy workflow.

Only the sites listed in `ALLOWED_ORIGINS` in `spotify-worker/wrangler.toml`
can read from the Worker; add any new domain there and run `npx wrangler
deploy` again. The Worker caches the answer for 60 seconds, so the card can
lag Spotify by up to a minute.
