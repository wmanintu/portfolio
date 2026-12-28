<template>
  <main id="main">
    <h1 class="page-name">{{ t.blog.title }}</h1>
    <ul>
      <li v-for="post in posts" :key="post.slug">
        <p class="label red">
          <time :datetime="post.date">{{ formatDate(post.date, locale) }}</time>
        </p>
        <h2 class="headline">
          <RouterLink :to="{ name: 'post', params: { slug: post.slug } }">{{
            post[locale].title
          }}</RouterLink>
        </h2>
        <p>{{ post[locale].summary }}</p>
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
.page-name {
  padding: clamp(0.75rem, 2vw, 2rem) var(--gutter) clamp(0.75rem, 1.5vw, 1.5rem);
  font-family: var(--display);
  font-variation-settings: "opsz" 60;
  font-size: clamp(5rem, 17vw, 17rem);
  font-weight: 500;
  line-height: 0.95;
  letter-spacing: -0.045em;
  text-align: center;
  text-transform: uppercase;
}

:lang(th) .page-name {
  font-size: clamp(4rem, 12vw, 12rem);
  line-height: 1.45;
  letter-spacing: 0;
}

ul {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(2.5rem, 4vw, 4rem) clamp(1.5rem, 4vw, 4rem);
  margin: 0 var(--gutter);
  padding: 0 0 var(--space);
  border-top: 5px solid var(--ink);
  list-style: none;
}

li {
  padding-top: 1.25rem;
  border-top: 1px solid var(--ink);
}

li > * + * {
  margin-top: 0.7rem;
}

/* The latest post is the lead story. */
li:first-child {
  display: grid;
  grid-column: 1 / -1;
  justify-items: center;
  padding: clamp(2rem, 5vw, 4.5rem) 0 clamp(0.5rem, 2vw, 1.5rem);
  border-top: 0;
  text-align: center;
}

li:first-child .headline {
  max-width: 18ch;
  font-size: var(--step-3);
}

:lang(th) li:first-child .headline {
  max-width: 26ch;
  font-size: clamp(2.1rem, 1.3rem + 3vw, 4.2rem);
}

li:first-child > p:last-child {
  max-width: 34rem;
  font-size: 1.2em;
}

@media (max-width: 800px) {
  ul {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
