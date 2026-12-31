<template>
  <header class="site-header">
    <RouterLink class="name" :to="{ name: 'home' }">
      {{ t.name.first }} {{ t.name.last }}
      <span class="nickname">({{ t.name.nickname }})</span>
    </RouterLink>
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
  position: fixed;
  inset: 0 0 auto;
  z-index: 10;
  display: flex;
  align-items: center;
  gap: 0.25rem 1.25rem;
  padding: 0.75rem var(--gutter);
  background: var(--paper);
  color: var(--ink);
}

/* The name stands in the left corner, everything else on the right. */
.name {
  margin-right: auto;
  font-size: 1.35rem;
  font-weight: 650;
  letter-spacing: -0.015em;
  text-decoration: none;
  white-space: nowrap;
}

.name:hover {
  text-decoration: underline;
}

.nickname {
  color: var(--muted);
}

nav {
  display: flex;
  gap: 0.25rem;
}

nav a {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  padding: 0 0.9rem;
  border-radius: 999px;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
}

nav a:hover,
nav a.router-link-active {
  background: var(--soft);
}

.controls {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.language {
  display: flex;
  height: 2.75rem;
  padding: 4px;
  border-radius: 999px;
  background: var(--soft);
}

.language button {
  min-width: 2.6rem;
  padding: 0 0.6rem;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--ink);
  font: 600 0.9rem var(--font);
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
  border: 0;
  border-radius: 50%;
  background: var(--soft);
  color: var(--ink);
  cursor: pointer;
}

.theme-toggle:hover {
  box-shadow: inset 0 0 0 2px currentColor;
}

.theme-toggle svg {
  width: 1.2rem;
  height: 1.2rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* Not enough room for one line: the menu gets a line of its own. */
@media (max-width: 760px) {
  .site-header {
    flex-wrap: wrap;
    padding-block: 0.6rem 0.4rem;
  }

  .name {
    font-size: 1.2rem;
  }

  nav {
    order: 1;
    width: 100%;
    margin-left: -0.8rem;
  }

  nav a {
    padding: 0 0.8rem;
  }

  .language button {
    min-width: 2.1rem;
    padding: 0 0.4rem;
  }
}

/* Keeps the name and the buttons on one line on the smallest phones. */
@media (max-width: 350px) {
  .site-header {
    column-gap: 0.5rem;
  }

  .name {
    font-size: 1.05rem;
  }

  .controls {
    gap: 0.25rem;
  }

  .language button {
    min-width: 1.8rem;
    padding: 0 0.25rem;
  }
}
</style>
