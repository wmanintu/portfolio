<template>
  <a class="skip-link" href="#main">{{ t.skipLink }}</a>
  <SiteHeader />
  <router-view />
  <footer class="site-footer">
    <div class="footer-inner">
      <p class="footer-name">{{ t.name.first }} {{ t.name.last }}</p>
      <p class="footer-links label">
        <a href="mailto:manintu.wut@gmail.com">manintu.wut@gmail.com</a>
        <a href="https://github.com/wmanintu" target="_blank" rel="noopener"
          >GitHub</a
        >
      </p>
      <p class="label">© {{ year }}</p>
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
  background: var(--red);
  color: #ffffff;
}

.skip-link:focus {
  top: 0.5rem;
}

.site-footer {
  padding: clamp(2rem, 4vw, 3.5rem) var(--gutter);
  border-top: 1px solid #444444;
  background: #000000;
  color: #ffffff;
}

.footer-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem 2.5rem;
}

.footer-name {
  font-family: var(--display);
  font-variation-settings: "opsz" 24;
  font-size: var(--step-2);
  letter-spacing: -0.03em;
  text-transform: uppercase;
}

.footer-links {
  text-transform: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.75rem;
}

.footer-links a:hover {
  color: inherit;
  text-decoration-thickness: 3px;
}
</style>
