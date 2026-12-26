<template>
  <main id="main">
    <h1 class="page-title">{{ t.blog.title }}</h1>
    <section class="part">
      <p class="label">{{ t.blog.label }}</p>
      <PostRows :posts="posts" heading="h2" />
    </section>
  </main>
</template>

<script setup>
import PostRows from "../components/PostRows.vue";
import { useLocale } from "../composables/useLocale.js";
import { posts } from "../posts/index.js";

const { t } = useLocale();
</script>

<style scoped>
.page-title {
  padding: clamp(1.5rem, 4vw, 3.5rem) var(--gutter) clamp(2rem, 5vw, 4.5rem);
}
</style>
