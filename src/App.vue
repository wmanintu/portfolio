<template>
  <a class="skip-link" href="#main">{{ t.skipLink }}</a>
  <SiteHeader />
  <router-view />
  <footer class="site-footer">
    <p>© {{ year }} {{ t.name.first }} {{ t.name.last }}</p>
  </footer>
</template>

<script setup>
import SiteHeader from "./components/SiteHeader.vue";
import { useTheme } from "./composables/useTheme.js";
import { useLocale } from "./composables/useLocale.js";

const { initTheme } = useTheme();
initTheme();

const { t } = useLocale();

const year = new Date().getFullYear();
</script>

<style>
.skip-link {
  position: absolute;
  left: var(--gutter);
  top: -3rem;
  z-index: 20;
  padding: 0.5rem 0.75rem;
  background: var(--ink);
  color: var(--paper);
}

.skip-link:focus {
  top: 0.5rem;
}

/* Reaches under the round corners of the page above. */
.site-footer {
  margin-top: calc(-1 * var(--round));
  padding: calc(var(--round) + clamp(2rem, 4vw, 3.5rem)) var(--gutter)
    clamp(2rem, 4vw, 3.5rem);
  background: var(--footer);
  color: #ffffff;
  font-weight: 600;
  text-align: center;
}
</style>
