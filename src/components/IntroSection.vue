<template>
  <section class="intro" aria-labelledby="role">
    <h1 id="role" class="title role">{{ t.intro.role }}</h1>

    <!-- Served from the site, in the smallest format the browser supports. -->
    <picture>
      <source
        type="image/avif"
        :srcset="`${portrait192Avif} 192w, ${portrait384Avif} 384w`"
        :sizes="sizes"
      />
      <source
        type="image/webp"
        :srcset="`${portrait192Webp} 192w, ${portrait384Webp} 384w`"
        :sizes="sizes"
      />
      <img
        :src="portrait192Jpg"
        :srcset="`${portrait192Jpg} 192w, ${portrait384Jpg} 384w`"
        :sizes="sizes"
        alt=""
        width="384"
        height="480"
        fetchpriority="high"
      />
    </picture>

    <div class="about">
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

// How wide the portrait is drawn: see the styles below.
const sizes = "(max-width: 760px) 27vw, 272px";

const { t } = useLocale();
</script>

<style scoped>
/* What I do on the left, the portrait on the right. */
.intro {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  grid-template-rows: auto 1fr;
  column-gap: clamp(2rem, 6vw, 6rem);
}

.role {
  max-width: 11ch;
  font-size: clamp(3rem, 1.1rem + 8vw, 8rem);
  line-height: 0.98;
  letter-spacing: -0.02em;
}

:lang(th) .role {
  max-width: none;
  letter-spacing: normal;
  font-size: clamp(2.5rem, 1.1rem + 5.6vw, 6rem);
  line-height: 1.3;
}

picture {
  grid-column: 2;
  grid-row: 1 / span 2;
}

picture img {
  width: 17rem;
  height: auto;
  aspect-ratio: 8 / 9;
  object-fit: cover;
  object-position: top;
  border-radius: var(--round);
}

.about {
  margin-top: clamp(1.5rem, 3vw, 2.5rem);
}

.lede {
  max-width: 38rem;
  font-size: var(--step-1);
  line-height: 1.4;
}

:lang(th) .lede {
  line-height: 1.65;
}

.background {
  max-width: 38rem;
  margin-top: 0.9rem;
  color: var(--muted);
}

.pills {
  margin-top: clamp(1.5rem, 3vw, 2.25rem);
}

.pills svg {
  width: 1.15em;
  height: 1.15em;
  fill: currentColor;
}

@media (max-width: 760px) {
  .intro {
    column-gap: 1rem;
  }

  .role {
    font-size: clamp(2.1rem, 0.35rem + 10vw, 4rem);
  }

  :lang(th) .role {
    font-size: clamp(1.75rem, 0.55rem + 6.2vw, 3.25rem);
  }

  /* Beside the headline only, so the text below has the full width. */
  picture {
    grid-row: 1;
  }

  picture img {
    width: clamp(5.5rem, 27vw, 10rem);
  }

  .about {
    grid-column: 1 / -1;
  }
}
</style>
