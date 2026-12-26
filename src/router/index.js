import { createRouter, createWebHistory } from "vue-router";
import Home from "../views/Home.vue";
import { useLocale } from "../composables/useLocale.js";
import { blogPage } from "../i18n/messages.js";
import { findPost } from "../posts/index.js";
import { loadPost } from "../posts/load.js";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/", name: "home", component: Home },
    {
      path: "/blog",
      name: "blog",
      component: () => import("../views/Blog.vue"),
    },
    {
      path: "/blog/:slug",
      name: "post",
      component: () => import("../views/BlogPost.vue"),
      props: true,
    },
    // The old separate projects page is now the "Personal projects" section.
    { path: "/project", redirect: { path: "/", hash: "#projects" } },
    { path: "/:pathMatch(.*)*", redirect: "/" },
  ],
  scrollBehavior(to) {
    if (to.hash) return { el: to.hash };
    return { top: 0 };
  },
});

// An address of a post that does not exist opens the list.
router.beforeEach((to) =>
  to.name === "post" && !findPost(to.params.slug) ? { name: "blog" } : true,
);

router.beforeResolve(async (to) => {
  if (to.name === "post") await loadPost(to.params.slug);
});

// The title and description of the page, in each language.
const { setPage } = useLocale();
router.afterEach((to) => {
  if (to.name === "post") setPage(findPost(to.params.slug));
  else if (to.name === "blog") setPage(blogPage);
  else setPage(null);
});

export default router;
