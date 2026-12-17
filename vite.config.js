import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

import { cloudflare } from "@cloudflare/vite-plugin";

export default defineConfig({
  // GitHub Pages serves the site from /portfolio/ (set in deploy.yml);
  // other hosts (local dev, Netlify) serve it from the root.
  base: process.env.BASE_PATH || "/",
  plugins: [vue(), cloudflare()],
  resolve: {
    extensions: [".mjs", ".js", ".ts", ".jsx", ".tsx", ".json", ".vue"],
  },
  server: {
    watch: {
      usePolling: true,
    },
  },
});
