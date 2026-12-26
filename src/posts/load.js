// The words of a post are loaded only when somebody opens it, and before its
// page is shown. The router does that.
const files = import.meta.glob("./content/*.js", { import: "default" });
const loaded = new Map();

export const loadPost = async (slug) => {
  if (!loaded.has(slug))
    loaded.set(slug, await files[`./content/${slug}.js`]());
};

export const loadedPost = (slug) => loaded.get(slug);
