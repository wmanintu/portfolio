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

img {
  width: 100%;
  height: auto;
  border: 1px solid var(--rule);
  border-radius: 2px;
}

figcaption {
  margin-top: 0.6rem;
  color: var(--muted);
  font-size: 0.95rem;
}
</style>
