// Cloudflare Worker that returns the last song played on Spotify.
// It keeps the Spotify client secret and refresh token on Cloudflare, so the
// public website never sees them.
//
// Secrets (set with `npx wrangler secret put <NAME>`):
//   SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REFRESH_TOKEN
// Variable (in wrangler.toml):
//   ALLOWED_ORIGINS  comma-separated sites allowed to call this Worker

const TOKEN_URL = "https://accounts.spotify.com/api/token";
const RECENT_URL =
  "https://api.spotify.com/v1/me/player/recently-played?limit=1";
const CACHE_SECONDS = 60;

// Reused between requests handled by the same Worker instance.
let cachedToken = null; // { value, expiresAt }

// Spotify's own error text, e.g. "invalid_grant: Invalid refresh token".
// It never contains the keys, so it is safe to return for troubleshooting.
async function spotifyError(response) {
  const text = await response.text();
  try {
    const data = JSON.parse(text);
    if (data.error_description) return `${data.error}: ${data.error_description}`;
    if (data.error?.message) return data.error.message;
  } catch {
    // Not JSON; fall through.
  }
  return text.slice(0, 200);
}

function missingSecrets(env) {
  return ["SPOTIFY_CLIENT_ID", "SPOTIFY_CLIENT_SECRET", "SPOTIFY_REFRESH_TOKEN"]
    .filter((name) => !env[name]);
}

async function getAccessToken(env) {
  if (cachedToken && Date.now() < cachedToken.expiresAt) {
    return cachedToken.value;
  }
  const response = await fetch(TOKEN_URL, {
    method: "POST",
    headers: {
      Authorization:
        "Basic " +
        btoa(`${env.SPOTIFY_CLIENT_ID}:${env.SPOTIFY_CLIENT_SECRET}`),
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: env.SPOTIFY_REFRESH_TOKEN,
    }),
  });
  if (!response.ok) {
    throw new Error(
      `Spotify token request failed: ${response.status} ${await spotifyError(response)}`
    );
  }
  const data = await response.json();
  cachedToken = {
    value: data.access_token,
    // Refresh a minute before Spotify's expiry.
    expiresAt: Date.now() + ((data.expires_in ?? 3600) - 60) * 1000,
  };
  return cachedToken.value;
}

async function getLastPlayed(env) {
  const token = await getAccessToken(env);
  const response = await fetch(RECENT_URL, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) {
    if (response.status === 401) cachedToken = null;
    throw new Error(
      `Spotify recently-played failed: ${response.status} ${await spotifyError(response)}`
    );
  }
  const data = await response.json();
  const track = data.items?.[0]?.track;
  if (!track) return null;
  return {
    name: track.name,
    artist: track.artists.map((artist) => artist.name).join(", "),
    albumImage: track.album.images?.[0]?.url ?? null,
    url: track.external_urls?.spotify ?? null,
  };
}

function corsHeaders(request, env) {
  const allowed = (env.ALLOWED_ORIGINS || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
  const origin = request.headers.get("Origin");
  const headers = { Vary: "Origin" };
  if (origin && (allowed.includes("*") || allowed.includes(origin))) {
    headers["Access-Control-Allow-Origin"] = origin;
    headers["Access-Control-Allow-Methods"] = "GET, OPTIONS";
  }
  return headers;
}

function json(body, status, extraHeaders) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...extraHeaders },
  });
}

export default {
  async fetch(request, env, ctx) {
    const cors = corsHeaders(request, env);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors });
    }
    if (request.method !== "GET") {
      return json({ error: "Method not allowed" }, 405, cors);
    }

    // Serve from Cloudflare's edge cache when possible, so visitors don't
    // each trigger a call to Spotify.
    const cache = globalThis.caches?.default;
    const cacheKey = new Request(new URL(request.url).origin + "/last-played");
    let cached = cache ? await cache.match(cacheKey) : null;

    if (!cached) {
      const missing = missingSecrets(env);
      if (missing.length) {
        return json(
          { error: "Worker secrets not set", detail: `Missing: ${missing.join(", ")}` },
          500,
          cors
        );
      }
      try {
        const song = await getLastPlayed(env);
        cached = json({ song }, 200, {
          "Cache-Control": `public, max-age=${CACHE_SECONDS}`,
        });
        if (cache) ctx.waitUntil(cache.put(cacheKey, cached.clone()));
      } catch (error) {
        console.error(error);
        return json(
          { error: "Could not load from Spotify", detail: error.message },
          502,
          cors
        );
      }
    }

    const response = new Response(cached.body, cached);
    for (const [key, value] of Object.entries(cors)) {
      response.headers.set(key, value);
    }
    return response;
  },
};
