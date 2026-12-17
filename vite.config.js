import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  // GitHub Pages serves the site from /portfolio/ (set in deploy.yml);
  // other hosts (local dev, Netlify) serve it from the root.
  base: process.env.BASE_PATH || "/",
  plugins: [vue()],
  css: {
    preprocessorOptions: {
      // Hide Sass deprecation warnings from libraries in node_modules
      // (Bulma); warnings from this project's own styles still show.
      scss: { quietDeps: true },
    },
  },
  resolve: {
    extensions: [".mjs", ".js", ".ts", ".jsx", ".tsx", ".json", ".vue"],
  },
  server: {
    watch: {
      usePolling: true,
    },
  },
});
