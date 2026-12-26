<template>
  <div class="text" :class="{ wide }">
    <h3 class="serif">
      <a :href="project.site" target="_blank" rel="noopener">{{
        project.name
      }}</a>
    </h3>

    <div class="body">
      <p class="summary">{{ project.summary }}</p>
      <p class="detail">{{ project.detail }}</p>
      <p class="stack">
        <span class="visually-hidden">{{ t.projects.builtWith }} </span>
        {{ project.stack.join(", ") }}
      </p>

      <p class="links">
        <a :href="project.site" target="_blank" rel="noopener">
          {{ t.projects.visit
          }}<span class="visually-hidden">: {{ project.name }}</span>
        </a>
        <RouterLink
          v-if="project.article"
          :to="{ name: 'post', params: { slug: project.article } }"
        >
          {{ t.projects.article
          }}<span class="visually-hidden">: {{ project.name }}</span>
        </RouterLink>
        <a
          v-if="project.source"
          :href="project.source"
          target="_blank"
          rel="noopener"
        >
          {{ t.projects.source
          }}<span class="visually-hidden">
            {{ t.projects.sourceFor }} {{ project.name }}</span
          >
        </a>
      </p>
    </div>
  </div>
</template>

<script setup>
import { useLocale } from "../composables/useLocale.js";

// wide: the name stands beside the text, not above it.
defineProps({
  project: { type: Object, required: true },
  wide: { type: Boolean, default: false },
});

const { t } = useLocale();
</script>

<style scoped>
h3 {
  font-size: var(--step-2);
}

h3 a {
  text-decoration: none;
}

h3 a:hover {
  text-decoration: underline;
}

.body {
  max-width: var(--measure);
  margin-top: 0.75rem;
}

.detail,
.stack {
  margin-top: 0.75rem;
  color: var(--muted);
  font-size: 0.95em;
}

.links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.5rem;
  margin-top: 1rem;
  font-weight: 600;
}

.wide {
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 7fr);
  gap: 0.75rem 2rem;
}

.wide .body {
  margin-top: 0.3rem;
}

@media (max-width: 800px) {
  .wide {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
