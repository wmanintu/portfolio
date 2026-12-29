<template>
  <section class="intro" aria-labelledby="name">
    <h1 id="name" class="title name">
      <span>
        {{ t.name.first }}
        <span class="nickname">({{ t.name.nickname }})</span>
      </span>
      <span class="last">
        <!-- Served from the site: 192px wide for normal screens, 384px
             for high-density ones, in the smallest format the browser
             supports. -->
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
            alt=""
            width="192"
            height="240"
            fetchpriority="high"
          />
        </picture>
        {{ t.name.last }}
      </span>
    </h1>

    <p class="role">{{ t.intro.role }}</p>
    <p class="lede">{{ t.intro.lede }}</p>
    <p class="background">{{ t.intro.background }}</p>
    <p class="pills">
      <a class="strong" href="mailto:manintu.wut@gmail.com">{{
        t.intro.email
      }}</a>
      <a :href="resumeUrl" download="Wut-Manintu-Resume.pdf">
        {{ t.intro.resume }}
      </a>
      <a href="https://github.com/wmanintu" target="_blank" rel="noopener">
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path
            d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
          />
        </svg>
        GitHub
      </a>
    </p>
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
.intro {
  display: grid;
  justify-items: center;
  text-align: center;
}

.name {
  display: grid;
  justify-items: center;
  font-size: clamp(3.4rem, 1.2rem + 9.6vw, 9rem);
  line-height: 1.02;
  letter-spacing: -0.04em;
}

:lang(th) .name {
  font-size: clamp(3rem, 1.2rem + 7.6vw, 7.5rem);
}

.nickname {
  color: var(--muted);
}

/* The portrait stands in the line, as if it were a letter. */
.last {
  display: flex;
  align-items: center;
  gap: 0.2em;
}

.last img {
  width: 0.9em;
  height: 0.9em;
  border-radius: 24%;
  object-fit: cover;
  object-position: 50% 22%;
}

.role {
  margin-top: clamp(1.75rem, 3.5vw, 2.75rem);
  font-size: var(--step-1);
  font-weight: 600;
}

.lede {
  max-width: 38rem;
  margin-top: 0.4rem;
  color: var(--muted);
  font-size: var(--step-1);
  line-height: 1.4;
  text-wrap: balance;
}

:lang(th) .lede {
  line-height: 1.65;
}

.background {
  max-width: 38rem;
  margin-top: 0.9rem;
  color: var(--muted);
  text-wrap: balance;
}

.pills {
  justify-content: center;
  margin-top: clamp(1.75rem, 3.5vw, 2.75rem);
}

.pills svg {
  width: 1.15em;
  height: 1.15em;
  fill: currentColor;
}
</style>
