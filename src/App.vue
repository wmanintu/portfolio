<template>
  <a class="skip-link" href="#main">{{ t.skipLink }}</a>
  <SiteHeader />
  <router-view />
  <footer class="site-footer">
    <div class="footer-inner">
      <p class="serif footer-role">{{ t.intro.role }}</p>
      <p class="footer-links">
        <a href="mailto:manintu.wut@gmail.com">manintu.wut@gmail.com</a>
        <a href="https://github.com/wmanintu" target="_blank" rel="noopener"
          >GitHub</a
        >
      </p>
      <p class="copyright">© {{ year }} {{ t.name.first }} {{ t.name.last }}</p>
    </div>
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
  background: var(--lime);
  color: var(--on-color);
}

.skip-link:focus {
  top: 0.5rem;
}

.site-footer {
  padding: clamp(2.5rem, 5vw, 4rem) var(--gutter);
  background: var(--footer);
  color: var(--on-footer);
}

.footer-inner {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 2.5rem 2rem;
  padding: 1.25rem 0;
  border-top: 1px solid currentColor;
  border-bottom: 1px solid currentColor;
}

.footer-role {
  font-size: var(--step-1);
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.5rem;
  align-self: center;
}

.copyright {
  grid-column: 1 / -1;
  font-size: 0.9rem;
}

@media (max-width: 700px) {
  .footer-inner {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.5rem;
  }
}
</style>
