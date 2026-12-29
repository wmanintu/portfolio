<template>
  <figure>
    <img :src="image" :alt="alt" :width="width" :height="height" />
    <figcaption>{{ caption }}</figcaption>
  </figure>
</template>

<script setup>
defineProps({
  image: { type: String, required: true },
  alt: { type: String, required: true },
  width: { type: Number, required: true },
  height: { type: Number, required: true },
  caption: { type: String, required: true },
});
</script>

<style scoped>
figure {
  margin: 1.75rem 0;
}

/* A picture stands on the bottom edge of a soft card. */
img {
  width: 100%;
  height: auto;
  padding: clamp(1rem, 4.5%, 3rem) clamp(1rem, 4.5%, 3rem) 0;
  border-radius: var(--round);
  background: var(--card);
}

figcaption {
  margin-top: 0.75rem;
  color: var(--muted);
  font-size: 0.94em;
}
</style>
