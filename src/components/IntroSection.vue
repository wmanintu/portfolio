<template>
  <section class="hero" aria-labelledby="name">
    <div class="who">
      <h1 id="name" class="page-title name">
        <span>
          {{ t.name.first }}
          <span class="nickname">({{ t.name.nickname }})</span>
        </span>
        <span>{{ t.name.last }}</span>
      </h1>
      <p class="role">{{ t.intro.role }}</p>
    </div>

    <div class="portrait">
      <picture>
        <source
          type="image/avif"
          :srcset="`${portrait192Avif} 1x, ${portrait384Avif} 2x`"
        />
        <source
          type="image/webp"
          :srcset="`${portrait192Webp} 1x, ${portrait384Webp} 2x`"
        />
        <img
          :src="portrait192Jpg"
          :srcset="`${portrait192Jpg} 1x, ${portrait384Jpg} 2x`"
          :alt="`${t.name.first} ${t.name.last}`"
          width="384"
          height="480"
          fetchpriority="high"
        />
      </picture>
    </div>
  </section>

  <section class="part" aria-labelledby="about-title">
    <h2 id="about-title" class="label">{{ t.intro.label }}</h2>
    <div>
      <p class="serif lede">{{ t.intro.lede }}</p>
      <div class="more">
        <p>{{ t.intro.background }}</p>
        <p class="pills">
          <a class="pill" href="mailto:manintu.wut@gmail.com">{{
            t.intro.email
          }}</a>
          <a class="pill" :href="resumeUrl" download="Wut-Manintu-Resume.pdf">{{
            t.intro.resume
          }}</a>
          <a
            class="pill"
            href="https://github.com/wmanintu"
            target="_blank"
            rel="noopener"
          >
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path
                d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
              />
            </svg>
            GitHub
          </a>
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useLocale } from "../composables/useLocale.js";
import portrait192Avif from "../assets/portrait-192.avif";
import portrait384Avif from "../assets/portrait-384.avif";
import portrait192Webp from "../assets/portrait-192.webp";
import portrait384Webp from "../assets/portrait-384.webp";
import portrait192Jpg from "../assets/portrait-192.jpg";
import portrait384Jpg from "../assets/portrait-384.jpg";

// In public/, so its address stays the same between builds.
const resumeUrl = `${import.meta.env.BASE_URL}wut-manintu-resume.pdf`;

const { t } = useLocale();
</script>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  margin-bottom: clamp(2rem, 4vw, 3.5rem);
}

.who {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  padding: clamp(1.5rem, 4vw, 4rem) 1.25rem clamp(1.5rem, 4vw, 3.5rem);
}

.name {
  display: flex;
  flex-direction: column;
  font-size: clamp(3.4rem, 8.6vw, 11rem);
}

.nickname {
  margin-left: -0.15em;
  font-size: 0.42em;
  letter-spacing: -0.02em;
  text-transform: none;
}

.role {
  max-width: 16rem;
  font-size: clamp(1rem, 0.9rem + 0.4vw, 1.3rem);
  line-height: 1.35;
  text-align: center;
  text-transform: uppercase;
}

.portrait {
  display: grid;
  place-items: center;
  padding: clamp(1.75rem, 4vw, 3.5rem) 1.25rem;
  background: var(--lime);
}

.portrait img {
  width: min(66vw, 24rem);
  height: auto;
  aspect-ratio: 0.86;
  object-fit: cover;
  object-position: 50% 0;
}

.lede {
  font-size: var(--step-2);
  text-wrap: pretty;
}

.more {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  gap: 1.5rem 3rem;
  margin-top: clamp(1.75rem, 4vw, 3rem);
}

.pill svg {
  width: 1.2em;
  height: 1.2em;
  fill: currentColor;
}

@media (max-width: 1000px) {
  .more {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (max-width: 700px) {
  .hero {
    grid-template-columns: minmax(0, 1fr);
  }

  .name {
    font-size: clamp(3.4rem, 19vw, 8rem);
  }
}
</style>
