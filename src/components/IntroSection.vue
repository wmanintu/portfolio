<template>
  <section class="intro" aria-labelledby="name">
    <h1 id="name" class="name">
      <span>
        {{ t.name.first }}
        <span class="nickname">({{ t.name.nickname }})</span>
      </span>
      <span>{{ t.name.last }}</span>
    </h1>

    <div class="about">
      <figure class="portrait">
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
            :alt="`${t.name.first} ${t.name.last}`"
            width="192"
            height="240"
            fetchpriority="high"
          />
        </picture>
      </figure>

      <div class="about-text">
        <p class="role">{{ t.intro.role }}</p>
        <p class="lede">{{ t.intro.lede }}</p>
        <p class="background">{{ t.intro.background }}</p>
        <p class="links">
          <a href="mailto:manintu.wut@gmail.com">{{ t.intro.email }}</a>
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
.intro {
  padding: clamp(2rem, 6vw, 5rem) var(--gutter) clamp(4rem, 9vw, 7rem);
}

.name {
  display: flex;
  flex-direction: column;
  font-family: var(--display);
  font-size: clamp(3.5rem, 13.5vw, 13rem);
  font-weight: 800;
  font-variation-settings: "wdth" 150;
  line-height: 0.88;
  letter-spacing: -0.02em;
}

.nickname {
  /* Lifted, so the brackets stay clear of the line below. */
  position: relative;
  top: -0.22em;
  color: var(--muted);
  font-size: 0.45em;
  font-weight: 600;
  letter-spacing: 0;
}

/* Thai has vowels above and below the letters, so the lines need room. */
:lang(th) .name {
  line-height: 1.3;
  letter-spacing: 0;
}

:lang(th) .nickname {
  top: 0;
}

.about {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: clamp(1.5rem, 4vw, 3.5rem);
  margin-top: clamp(2rem, 5vw, 3.5rem);
}

.portrait {
  flex: 0 0 auto;
  width: clamp(8rem, 16vw, 12rem);
  margin: 0;
}

.portrait img {
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border-radius: 2px;
}

.about-text {
  flex: 1 1 22rem;
  max-width: var(--measure);
}

.role {
  margin-bottom: 0.75rem;
  font-family: var(--display);
  font-size: clamp(1.35rem, 1.15rem + 0.9vw, 1.9rem);
  font-weight: 700;
  font-variation-settings: "wdth" 115;
  line-height: 1.15;
  letter-spacing: -0.01em;
}

.lede {
  font-size: var(--step-1);
  line-height: 1.45;
}

.background {
  margin-top: 1rem;
  color: var(--muted);
}

.links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.5rem;
  margin-top: 1.5rem;
  font-family: var(--display);
  font-size: 1.05rem;
  font-weight: 500;
  font-variation-settings: "wdth" 110;
}

.links a {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
}

.links svg {
  width: 1.1em;
  height: 1.1em;
  fill: currentColor;
}

@media (max-width: 600px) {
  .name {
    font-size: clamp(3rem, 16vw, 6rem);
    font-variation-settings: "wdth" 115;
  }
}
</style>
