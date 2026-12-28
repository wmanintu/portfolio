import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

import { cloudflare } from "@cloudflare/vite-plugin";

import { blogPage } from "./src/i18n/messages.js";
import { posts } from "./src/posts/index.js";

const escape = (text) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Writes an HTML file for the blog and for each post. GitHub Pages then
// answers their addresses with 200, and apps that show a preview of a link
// find the right title, because they do not run the page's code.
const blogPages = () => ({
  name: "blog-pages",
  apply: "build",
  enforce: "post",
  generateBundle(_, bundle) {
    const home = bundle["index.html"]?.source;
    if (!home) return;
    const write = (fileName, { title, summary }) => {
      const name = escape(`${title} | Wut Manintu`);
      const about = escape(summary);
      const source = home
        .replace(/<title>.*?<\/title>/s, () => `<title>${name}</title>`)
        .replace(
          /<meta name="description"[^>]*>/,
          () => `<meta name="description" content="${about}" />
	<meta property="og:type" content="article" />
	<meta property="og:title" content="${escape(title)}" />
	<meta property="og:description" content="${about}" />`,
        );
      this.emitFile({ type: "asset", fileName, source });
    };
    write("blog/index.html", blogPage.en);
    for (const post of posts) write(`blog/${post.slug}.html`, post.en);
  },
});

// Tells index.html where the fonts are, so the browser fetches them at once
// and not only after it has read the styles and the code.
const LATIN = [
  "bodoni-moda-latin-opsz-normal",
  "jost-latin-wght-normal",
  "newsreader-latin-opsz-normal",
];
const FONTS = {
  en: LATIN,
  th: [
    ...LATIN,
    "anuphan-thai-wght-normal",
    "noto-serif-thai-thai-wght-normal",
  ],
};
const earlyFonts = () => {
  let base;
  return {
    name: "early-fonts",
    apply: "build",
    configResolved(config) {
      base = config.base;
    },
    transformIndexHtml: {
      order: "post",
      handler(html, { bundle }) {
        const address = (name) => {
          const file = Object.keys(bundle).find((x) =>
            x.startsWith(`assets/${name}-`),
          );
          if (!file) throw new Error(`The font ${name} is not in the build`);
          return base + file;
        };
        const found = Object.fromEntries(
          Object.entries(FONTS).map(([lang, names]) => [
            lang,
            names.map(address),
          ]),
        );
        const empty = "fonts = { en: [], th: [] }";
        if (!html.includes(empty))
          throw new Error("index.html has no place for the fonts");
        return html.replace(empty, () => `fonts = ${JSON.stringify(found)}`);
      },
    },
  };
};

export default defineConfig({
  // GitHub Pages serves the site from /portfolio/ (set in deploy.yml);
  // other hosts (local dev, Netlify) serve it from the root.
  base: process.env.BASE_PATH || "/",
  plugins: [vue(), cloudflare(), earlyFonts(), blogPages()],
  resolve: {
    extensions: [".mjs", ".js", ".ts", ".jsx", ".tsx", ".json", ".vue"],
  },
  server: {
    watch: {
      usePolling: true,
    },
  },
});
