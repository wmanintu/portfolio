// Gets a new Spotify refresh token for the Worker, in one step.
//
//   node get-refresh-token.mjs
//
// Before running: in the Spotify developer dashboard, open your app's
// Settings and add this Redirect URI:  http://127.0.0.1:8888/callback
//
// The script asks for your client ID and secret, opens Spotify's approval
// page, catches the reply on your own computer, and prints the refresh token.
// Nothing is sent anywhere except to Spotify.

import http from "node:http";
import { exec } from "node:child_process";
import readline from "node:readline/promises";

const PORT = 8888;
const REDIRECT_URI = `http://127.0.0.1:${PORT}/callback`;
const SCOPES = "user-read-recently-played user-read-currently-playing";

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const clientId = (process.env.SPOTIFY_CLIENT_ID || (await rl.question("Spotify client ID: "))).trim();
const clientSecret = (process.env.SPOTIFY_CLIENT_SECRET || (await rl.question("Spotify client secret: "))).trim();
rl.close();

if (!clientId || !clientSecret) {
  console.error("Both the client ID and the client secret are needed.");
  process.exit(1);
}

const state = Math.random().toString(36).slice(2);
const authUrl =
  "https://accounts.spotify.com/authorize?" +
  new URLSearchParams({
    client_id: clientId,
    response_type: "code",
    redirect_uri: REDIRECT_URI,
    scope: SCOPES,
    state,
    show_dialog: "true",
  });

function finish(res, status, message) {
  res.writeHead(status, { "Content-Type": "text/plain; charset=utf-8" });
  res.end(message);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, REDIRECT_URI);
  if (url.pathname !== "/callback") return finish(res, 404, "Not found");

  const error = url.searchParams.get("error");
  if (error) {
    finish(res, 400, `Spotify said: ${error}. You can close this tab.`);
    console.error(`\nSpotify said: ${error}`);
    return shutdown(1);
  }
  if (url.searchParams.get("state") !== state) {
    return finish(res, 400, "Unexpected request. Please start again.");
  }

  const response = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization: "Basic " + Buffer.from(`${clientId}:${clientSecret}`).toString("base64"),
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      code: url.searchParams.get("code"),
      redirect_uri: REDIRECT_URI,
    }),
  });
  const data = await response.json();

  if (!response.ok || !data.refresh_token) {
    finish(res, 500, "Spotify refused the request. See the terminal for details.");
    console.error("\nSpotify refused the request:", data.error_description || data.error || data);
    console.error("Check the client ID and secret, and that the Redirect URI is saved in the app.");
    return shutdown(1);
  }

  finish(res, 200, "Done! Go back to the terminal. You can close this tab.");
  console.log("\nYour new refresh token:\n");
  console.log(data.refresh_token);
  console.log("\nSave it in the Worker with:");
  console.log("  npx wrangler secret put SPOTIFY_REFRESH_TOKEN");
  console.log("or in the Cloudflare dashboard: Worker > Settings > Variables and Secrets.\n");
  shutdown(0);
});

function shutdown(code) {
  server.close(() => process.exit(code));
}

server.listen(PORT, "127.0.0.1", () => {
  console.log("\nOpening Spotify in your browser. Log in and click Agree.");
  console.log("If it doesn't open, copy this link into your browser:\n");
  console.log(authUrl + "\n");
  const opener =
    process.platform === "darwin" ? "open" : process.platform === "win32" ? 'start ""' : "xdg-open";
  exec(`${opener} "${authUrl}"`, () => {});
});
