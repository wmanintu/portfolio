<template>
  <ul>
    <li v-for="post in posts" :key="post.slug">
      <component :is="heading" class="serif">
        <RouterLink :to="{ name: 'post', params: { slug: post.slug } }">{{
          post[locale].title
        }}</RouterLink>
      </component>
      <div>
        <p>{{ post[locale].summary }}</p>
        <p class="date">
          <time :datetime="post.date">{{ formatDate(post.date, locale) }}</time>
        </p>
      </div>
    </li>
  </ul>
</template>

<script setup>
import { useLocale } from "../composables/useLocale.js";
import { formatDate } from "../posts/index.js";

defineProps({
  posts: { type: Array, required: true },
  heading: { type: String, default: "h3" },
});

const { locale } = useLocale();
</script>

<style scoped>
ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

li {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 4fr);
  gap: 0.75rem 3rem;
  padding: clamp(1.25rem, 2.5vw, 2rem) 0;
  border-bottom: 1px solid var(--rule);
}

li:first-child {
  padding-top: 0;
}

.serif {
  font-size: var(--step-1);
  text-wrap: balance;
}

.serif a {
  text-decoration: none;
}

.serif a:hover {
  text-decoration: underline;
}

.date {
  margin-top: 0.4rem;
  color: var(--muted);
  font-size: 0.9em;
}

@media (max-width: 800px) {
  li {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
