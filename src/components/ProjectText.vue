<template>
  <div>
    <h3 class="headline">
      <a :href="project.site" target="_blank" rel="noopener">{{
        project.name
      }}</a>
    </h3>

    <p class="summary">{{ project.summary }}</p>
    <p class="detail">{{ project.detail }}</p>
    <p class="stack label">
      <span class="visually-hidden">{{ t.projects.builtWith }} </span>
      {{ project.stack.join(", ") }}
    </p>

    <p class="links label">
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
</template>

<script setup>
import { useLocale } from "../composables/useLocale.js";

defineProps({
  project: { type: Object, required: true },
});

const { t } = useLocale();
</script>

<style scoped>
.summary {
  margin-top: 0.7rem;
  font-size: 1.12em;
  line-height: 1.4;
}

:lang(th) .summary {
  line-height: 1.65;
}

.detail {
  margin-top: 0.7rem;
  color: var(--muted);
}

.stack {
  margin-top: 0.9rem;
  color: var(--red-ink);
}

:lang(th) .stack {
  font-size: 0.8rem;
}

.links {
  margin-top: 1.1rem;
}
</style>
