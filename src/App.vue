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

const { t, initLocale } = useLocale();
initLocale();

const year = new Date().getFullYear();
</script>

<style>
.skip-link {
  position: absolute;
  left: var(--gutter);
  top: -3rem;
  z-index: 20;
  padding: 0.5rem 0.75rem;
  background: var(--accent);
  color: var(--on-accent);
}

.skip-link:focus {
  top: 0.5rem;
}

.site-footer {
  padding: 2rem var(--gutter) 2.5rem;
  color: var(--muted);
  font-size: 0.9rem;
}
</style>
