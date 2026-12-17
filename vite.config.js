import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  // Served from https://wmanintu.github.io/portfolio/ on GitHub Pages
  base: "/portfolio/",
  plugins: [vue()],
  resolve: {
    extensions: [".mjs", ".js", ".ts", ".jsx", ".tsx", ".json", ".vue"],
  },
  server: {
    watch: {
      usePolling: true,
    },
  },
});
