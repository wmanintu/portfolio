# Portfolio

Personal portfolio built with Vue 3 + Vite, hosted free on GitHub Pages at
**https://wmanintu.github.io/portfolio/**.

## Local development

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
```

Copy `.env.example` to `.env.local` and fill in the values you have (the
map and Spotify cards show a placeholder without them).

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

To try the Spotify card locally, run the Worker too: copy
`spotify-worker/.dev.vars.example` to `spotify-worker/.dev.vars`, fill in
your Spotify keys, run `npx wrangler dev` inside `spotify-worker/`, and set
`VITE_SPOTIFY_WORKER_URL=http://localhost:8787` in `.env.local`.

### Security updates

`npm audit` lists known vulnerabilities in the packages; `npm audit fix`
applies safe updates. GitHub's Dependabot also flags them on the repository.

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

**Getting a Spotify refresh token.** If you don't have one, or the Worker
reports `Refresh token revoked`, make a new one:

1. In the [Spotify developer dashboard](https://developer.spotify.com/dashboard),
   open your app → **Settings** → add the Redirect URI
   `http://127.0.0.1:8888/callback` → **Save**.
2. In `spotify-worker/`, run `node get-refresh-token.mjs`, enter your client ID
   and secret, and click **Agree** in the browser window that opens.
3. Save the printed token with `npx wrangler secret put SPOTIFY_REFRESH_TOKEN`.

Only the sites listed in `ALLOWED_ORIGINS` in `spotify-worker/wrangler.toml`
can read from the Worker; add any new domain there and run `npx wrangler
deploy` again. The Worker caches the answer for 60 seconds, so the card can
lag Spotify by up to a minute.
