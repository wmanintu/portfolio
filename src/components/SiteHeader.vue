<template>
  <header class="site-header">
    <nav :aria-label="t.nav.label">
      <a href="#projects">{{ t.nav.projects }}</a>
      <a href="#contact">{{ t.nav.contact }}</a>
    </nav>
    <div class="controls">
      <div class="language" role="group" :aria-label="t.language.label">
        <button
          v-for="option in LOCALES"
          :key="option.code"
          type="button"
          :lang="option.code"
          :aria-pressed="locale === option.code"
          :aria-label="option.name"
          :title="option.name"
          @click="setLocale(option.code)"
        >
          {{ option.label }}
        </button>
      </div>
      <button
        type="button"
        class="theme-toggle"
        :aria-label="isDark ? t.theme.toLight : t.theme.toDark"
        :title="isDark ? t.theme.toLight : t.theme.toDark"
        @click="toggleTheme"
      >
        <!-- Sun, shown in dark theme -->
        <svg v-if="isDark" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4.5" />
          <path
            d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1"
          />
        </svg>
        <!-- Moon, shown in light theme -->
        <svg v-else viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
        </svg>
      </button>
    </div>
  </header>
</template>

<script setup>
import { useTheme } from "../composables/useTheme.js";
import { useLocale, LOCALES } from "../composables/useLocale.js";

const { isDark, toggleTheme } = useTheme();
const { locale, t, setLocale } = useLocale();
</script>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  gap: 0.75rem 2.5rem;
  padding: 0.75rem var(--gutter);
  border-bottom: 1px solid var(--rule);
  background: var(--paper);
  font-size: var(--step--1);
}

nav {
  display: flex;
  gap: 1.75rem;
}

nav a {
  color: var(--ink);
  font-weight: 500;
  text-decoration: none;
  white-space: nowrap;
}

nav a:hover {
  color: var(--accent);
  text-decoration: underline;
}

.controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-left: auto;
}

.language {
  display: flex;
  height: 2.5rem;
  border: 1px solid var(--rule);
  border-radius: 3px;
}

.language button {
  min-width: 2.5rem;
  padding: 0 0.5rem;
  border: 0;
  background: transparent;
  color: var(--muted);
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
}

.language button:hover {
  color: var(--ink);
}

.language button[aria-pressed="true"] {
  background: var(--accent);
  color: var(--on-accent);
}

.theme-toggle {
  display: grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  padding: 0;
  border: 1px solid var(--rule);
  border-radius: 3px;
  background: transparent;
  color: var(--ink);
  cursor: pointer;
}

.theme-toggle:hover {
  border-color: var(--ink);
}

.theme-toggle svg {
  width: 1.125rem;
  height: 1.125rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

@media (max-width: 640px) {
  .site-header {
    gap: 0.75rem;
  }

  nav {
    gap: 1rem;
  }
}
</style>
