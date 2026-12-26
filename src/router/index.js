import { createRouter, createWebHistory } from "vue-router";
import Home from "../views/Home.vue";
import { useLocale } from "../composables/useLocale.js";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/", name: "home", component: Home },
    {
      path: "/blog/erp-ai-factory",
      name: "erp-post",
      component: () => import("../views/ErpPost.vue"),
      // Which title and description in messages.js the page uses.
      meta: { page: "erpPost" },
    },
    // One post so far, so /blog opens it.
    { path: "/blog", redirect: { name: "erp-post" } },
    // The old separate projects page is now the "Personal projects" section.
    { path: "/project", redirect: { path: "/", hash: "#projects" } },
    { path: "/:pathMatch(.*)*", redirect: "/" },
  ],
  scrollBehavior(to) {
    if (to.hash) return { el: to.hash };
    return { top: 0 };
  },
});

const { setPage } = useLocale();
router.afterEach((to) => setPage(to.meta.page));

export default router;
