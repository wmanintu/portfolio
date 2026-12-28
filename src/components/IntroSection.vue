<template>
  <section aria-labelledby="name">
    <h1 id="name" class="masthead">
      <span class="first"
        >{{ t.name.first }}
        <span class="nickname">({{ t.name.nickname }})</span></span
      >
      <span>{{ t.name.last }}</span>
    </h1>

    <div class="cover">
      <div class="main-line">
        <p class="label red">{{ t.intro.role }}</p>
        <p class="headline">{{ t.intro.lede }}</p>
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

      <div class="side-line">
        <p>{{ t.intro.background }}</p>
        <p class="links label">
          <a href="mailto:manintu.wut@gmail.com">{{ t.intro.email }}</a>
          <a :href="resumeUrl" download="Wut-Manintu-Resume.pdf">{{
            t.intro.resume
          }}</a>
          <a
            class="github"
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
/* The name runs across the page, like the name of a magazine. */
.masthead {
  display: flex;
  justify-content: center;
  gap: 0.22em;
  padding: clamp(0.75rem, 2vw, 2rem) var(--gutter) clamp(0.5rem, 1.2vw, 1.25rem);
  font-family: var(--display);
  font-variation-settings: "opsz" 48;
  font-size: 11.3vw;
  font-weight: 500;
  line-height: 0.95;
  letter-spacing: -0.045em;
  text-transform: uppercase;
  white-space: nowrap;
}

.nickname {
  margin-left: -0.35em;
  color: var(--red-ink);
  font-variation-settings: "opsz" 20;
  font-size: 0.3em;
  letter-spacing: -0.01em;
  text-transform: none;
}

:lang(th) .masthead {
  font-size: 11.5vw;
  line-height: 1.4;
  letter-spacing: 0;
}

:lang(th) .nickname {
  margin-left: -0.2em;
}

.cover {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 24rem) minmax(0, 1fr);
  gap: 2rem clamp(1.5rem, 4vw, 4.5rem);
  margin: 0 var(--gutter);
  padding: clamp(1.25rem, 2.5vw, 2.25rem) 0 var(--space);
  border-top: 1px solid var(--ink);
}

.main-line .headline {
  margin-top: 0.75rem;
  font-size: clamp(1.7rem, 1rem + 1.75vw, 3rem);
  line-height: 1.12;
  text-wrap: pretty;
}

:lang(th) .main-line .headline {
  font-size: clamp(1.5rem, 0.9rem + 1.35vw, 2.4rem);
  line-height: 1.55;
}

.portrait img {
  width: 100%;
  height: auto;
  aspect-ratio: 0.86;
  object-fit: cover;
  object-position: 50% 0;
  filter: grayscale(1) contrast(1.06);
}

.side-line {
  align-self: end;
  padding-top: 1rem;
  border-top: 1px solid var(--rule);
}

.links {
  flex-direction: column;
  align-items: start;
  margin-top: 1.5rem;
}

.github {
  display: inline-flex;
  align-items: center;
  gap: 0.5em;
}

.github svg {
  width: 1.25em;
  height: 1.25em;
  fill: currentColor;
}

@media (max-width: 1000px) {
  .cover {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }

  .portrait {
    order: -1;
    grid-row: span 2;
  }

  .side-line {
    align-self: start;
  }
}

@media (max-width: 640px) {
  .masthead,
  :lang(th) .masthead {
    flex-direction: column;
    align-items: center;
    gap: 0;
    font-size: 19vw;
  }

  .masthead {
    padding-top: 1.25rem;
    line-height: 0.9;
  }

  :lang(th) .masthead {
    line-height: 1.3;
  }

  .cover {
    grid-template-columns: minmax(0, 1fr);
  }

  .portrait {
    grid-row: auto;
  }
}
</style>
