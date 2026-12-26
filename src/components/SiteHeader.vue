<template>
  <header class="site-header">
    <RouterLink class="brand serif" :to="{ name: 'home' }"
      >{{ t.name.first }} {{ t.name.last }}</RouterLink
    >
    <nav :aria-label="t.nav.label">
      <a :href="`${home}#projects`">{{ t.nav.projects }}</a>
      <RouterLink :to="{ name: 'blog' }">{{ t.nav.blog }}</RouterLink>
      <a :href="`${home}#contact`">{{ t.nav.contact }}</a>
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

// Plain links with the full address of the home page: on the home page they
// jump to the section, and from a blog post they open the home page there.
const home = import.meta.env.BASE_URL;

const { isDark, toggleTheme } = useTheme();
const { locale, t, setLocale } = useLocale();
</script>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 10;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem clamp(1.25rem, 4vw, 4rem);
  background: var(--paper);
}

.brand {
  font-size: 1.15rem;
  text-decoration: none;
  text-transform: uppercase;
  white-space: nowrap;
}

nav {
  display: flex;
  gap: 1.75rem;
}

nav a {
  padding: 0.35rem 0;
  border-bottom: 1px solid transparent;
  font-size: 0.95rem;
  text-decoration: none;
  text-transform: uppercase;
  white-space: nowrap;
}

nav a:hover,
nav a.router-link-active {
  border-color: currentColor;
}

.controls {
  display: flex;
  align-items: center;
  justify-self: end;
  gap: 0.6rem;
}

.language {
  display: flex;
  height: 2.75rem;
  padding: 3px;
  border: 1px solid var(--ink);
  border-radius: 999px;
}

.language button {
  min-width: 2.5rem;
  padding: 0 0.6rem;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--ink);
  font: 600 0.85rem var(--text);
  cursor: pointer;
}

.language button:hover {
  text-decoration: underline;
}

.language button[aria-pressed="true"] {
  background: var(--ink);
  color: var(--paper);
  text-decoration: none;
}

.theme-toggle {
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  padding: 0;
  border: 1px solid var(--ink);
  border-radius: 50%;
  background: transparent;
  color: var(--ink);
  cursor: pointer;
}

.theme-toggle:hover {
  background: var(--ink);
  color: var(--paper);
}

.theme-toggle svg {
  width: 1.2rem;
  height: 1.2rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}

@media (max-width: 800px) {
  .site-header {
    grid-template-columns: auto 1fr;
  }

  .brand {
    display: none;
  }
}

@media (max-width: 480px) {
  .site-header {
    gap: 0.5rem;
  }

  nav {
    gap: 0.8rem;
  }

  nav a {
    font-size: 0.8rem;
  }

  .controls {
    gap: 0.35rem;
  }

  .language button {
    min-width: 2.1rem;
    padding: 0 0.3rem;
  }
}

@media (max-width: 340px) {
  nav {
    gap: 0.55rem;
  }

  nav a {
    font-size: 0.72rem;
  }
}
</style>
