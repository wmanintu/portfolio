import { createApp } from "vue";
import router from "./router";
import App from "./App.vue";
import { useLocale } from "./composables/useLocale.js";
import { fontsReady } from "./fonts.js";
import "./styles.css";

const { locale, initLocale } = useLocale();
initLocale();

const app = createApp(App).use(router);

// Show the page once, complete, instead of piece by piece.
Promise.allSettled([fontsReady(locale.value), router.isReady()]).then(() =>
  app.mount("#app"),
);
