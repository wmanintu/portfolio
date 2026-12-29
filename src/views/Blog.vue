<template>
  <main id="main">
    <h1 class="title large">{{ t.blog.title }}</h1>
    <ul>
      <li v-for="post in posts" :key="post.slug">
        <h2 class="title">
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
h1 {
  text-align: center;
}

ul {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(0.75rem, 1.5vw, 1.25rem);
  margin: clamp(2.5rem, 6vw, 5rem) 0 0;
  padding: 0;
  list-style: none;
}

/* The whole card opens the post. */
li {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: clamp(3.5rem, 9vw, 8rem) 1rem;
  padding: clamp(1.5rem, 3.2vw, 2.75rem);
  border-radius: var(--round);
  background: var(--card);
}

li a::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: var(--round);
}

.summary {
  max-width: 28rem;
}

.date {
  margin-top: 0.5rem;
  color: var(--muted);
}

@media (max-width: 800px) {
  ul {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
