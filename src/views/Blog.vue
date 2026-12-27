<template>
  <main id="main" class="blog">
    <h1>{{ t.blog.title }}</h1>
    <ul>
      <li v-for="post in posts" :key="post.slug">
        <h2>
          <RouterLink :to="{ name: 'post', params: { slug: post.slug } }">
            {{ post[locale].title }}
          </RouterLink>
        </h2>
        <div class="about">
          <p class="summary">{{ post[locale].summary }}</p>
          <p class="date">
            <time :datetime="post.date">{{
              formatDate(post.date, locale)
            }}</time>
          </p>
        </div>
      </li>
    </ul>
  </main>
</template>

<script setup>
import { useLocale } from "../composables/useLocale.js";
import { formatDate, posts } from "../posts/index.js";

const { locale, t } = useLocale();
</script>

<style scoped>
.blog {
  padding: clamp(2rem, 6vw, 5rem) var(--gutter) clamp(3rem, 6vw, 5rem);
}

h1 {
  font-family: var(--display);
  font-size: clamp(2.4rem, 1.4rem + 5vw, 5.5rem);
  font-weight: 800;
  font-variation-settings: "wdth" 130;
  line-height: 1;
  letter-spacing: -0.02em;
}

ul {
  margin: clamp(2rem, 5vw, 3.5rem) 0 0;
  padding: 0;
  list-style: none;
}

/* Rows like those of the personal projects. */
li {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: 1rem clamp(1.5rem, 5vw, 5rem);
  padding: clamp(1.75rem, 3.5vw, 2.75rem) 0;
  border-top: 1px solid var(--rule);
}

li:last-child {
  border-bottom: 1px solid var(--rule);
}

h2 {
  font-family: var(--display);
  font-size: var(--step-2);
  font-weight: 700;
  font-variation-settings: "wdth" 120;
  line-height: 1.15;
  letter-spacing: -0.01em;
  text-wrap: balance;
}

h2 a {
  color: var(--ink);
  text-decoration: none;
}

h2 a:hover {
  color: var(--link);
}

/* Thai vowels and tone marks need more room between lines. */
:lang(th) h1,
:lang(th) h2 {
  line-height: 1.35;
}

.summary {
  max-width: var(--measure);
}

.date {
  margin-top: 0.5rem;
  color: var(--muted);
}

@media (max-width: 800px) {
  li {
    grid-template-columns: 1fr;
  }
}
</style>
