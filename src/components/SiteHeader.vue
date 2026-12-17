<template>
  <header class="site-header">
    <nav aria-label="Sections">
      <a href="#projects">Personal projects</a>
      <a href="#contact">Contact</a>
    </nav>
    <button
      type="button"
      class="theme-toggle"
      :aria-label="isDark ? 'Switch to light theme' : 'Switch to dark theme'"
      :title="isDark ? 'Switch to light theme' : 'Switch to dark theme'"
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
  </header>
</template>

<script setup>
import { useTheme } from "../composables/useTheme.js";

const { isDark, toggleTheme } = useTheme();
</script>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.75rem var(--gutter);
  background: color-mix(in srgb, var(--paper) 88%, transparent);
  backdrop-filter: blur(8px);
}

nav {
  display: flex;
  gap: 1.75rem;
}

nav a {
  color: var(--ink);
  font-family: var(--display);
  font-size: 1rem;
  font-weight: 500;
  font-variation-settings: "wdth" 110;
  text-decoration: none;
  white-space: nowrap;
}

@media (max-width: 400px) {
  nav {
    gap: 1.1rem;
  }
  nav a {
    font-size: 0.95rem;
    font-variation-settings: "wdth" 100;
  }
}

nav a:hover {
  text-decoration: underline;
}

.theme-toggle {
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  padding: 0;
  border: 1px solid var(--rule);
  border-radius: 50%;
  background: transparent;
  color: var(--ink);
  cursor: pointer;
}

.theme-toggle:hover {
  border-color: var(--ink);
}

.theme-toggle svg {
  width: 1.25rem;
  height: 1.25rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style>
