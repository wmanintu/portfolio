<template>
  <section class="intro" aria-labelledby="name">
    <h1 id="name" class="name">Wut Manintu</h1>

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
          alt="Wut Manintu"
          width="192"
          height="240"
          fetchpriority="high"
        />
      </picture>
    </figure>

    <div class="about">
      <p class="role">{{ t.intro.role }}</p>
      <p class="lede">{{ t.intro.lede }}</p>
      <p class="background">{{ t.intro.background }}</p>
      <p class="links">
        <a class="button primary" href="mailto:manintu.wut@gmail.com">
          {{ t.intro.email }}
        </a>
        <a class="button" :href="resumeUrl" download="Wut-Manintu-Resume.pdf">
          {{ t.intro.resume }}
        </a>
        <a
          class="button"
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

    <dl class="facts">
      <div>
        <dt>{{ t.intro.facts.location }}</dt>
        <dd>{{ t.intro.facts.locationValue }}</dd>
      </div>
      <div>
        <dt>{{ t.intro.facts.time }}</dt>
        <dd>
          <time :datetime="isoTime">{{ localTime }}</time>
        </dd>
      </div>
      <div>
        <dt>{{ t.intro.facts.languages }}</dt>
        <dd>{{ t.intro.facts.languagesValue }}</dd>
      </div>
      <div>
        <dt>{{ t.intro.facts.tools }}</dt>
        <dd>Vue.js, React</dd>
      </div>
    </dl>
  </section>
</template>

<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from "vue";
import { useLocale } from "../composables/useLocale.js";
import portrait192Avif from "../assets/portrait-192.avif";
import portrait384Avif from "../assets/portrait-384.avif";
import portrait192Webp from "../assets/portrait-192.webp";
import portrait384Webp from "../assets/portrait-384.webp";
import portrait192Jpg from "../assets/portrait-192.jpg";
import portrait384Jpg from "../assets/portrait-384.jpg";

// In public/, so its address stays the same between builds.
const resumeUrl = `${import.meta.env.BASE_URL}wut-manintu-resume.pdf`;

const TIME_ZONE = "Asia/Bangkok";
const { locale, t } = useLocale();
const localTime = ref("");
const isoTime = ref("");

const update = () => {
  const now = new Date();
  localTime.value = now.toLocaleTimeString(
    locale.value === "th" ? "th-TH" : "en-US",
    { hour: "numeric", minute: "2-digit", timeZone: TIME_ZONE }
  );
  isoTime.value = now.toISOString();
};

let timer;
onMounted(() => {
  update();
  timer = setInterval(update, 15000);
});
onBeforeUnmount(() => clearInterval(timer));
watch(locale, update);
</script>

<style scoped>
.intro {
  display: grid;
  grid-template-columns: var(--columns);
  gap: clamp(2rem, 4.5vw, 3.5rem) var(--column-gap);
  padding: clamp(1.5rem, 4vw, 3.5rem) var(--gutter) var(--section);
}

.name {
  grid-column: 1 / -1;
  /* Optical alignment: the W has space on its left. */
  margin-left: -0.03em;
  font-family: var(--display);
  font-size: var(--step-4);
  font-weight: 300;
  line-height: 1.05;
  letter-spacing: -0.035em;
}

.portrait {
  max-width: 20rem;
  margin: 0;
}

.portrait img {
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 5;
  object-fit: cover;
}

.about {
  align-self: end;
}

.role {
  font-family: var(--display);
  font-size: var(--step-2);
  font-weight: 300;
  line-height: 1.3;
}

.lede {
  max-width: var(--measure);
  margin-top: 1.25rem;
  font-size: var(--step-1);
  line-height: 1.65;
}

.background {
  max-width: var(--measure);
  margin-top: 0.75rem;
  color: var(--muted);
}

.links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem 2rem;
  margin-top: 2.25rem;
}

.button {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
}

.button.primary {
  min-height: 3rem;
  padding: 0.5rem 1.9rem;
  background: var(--accent);
  color: var(--on-accent);
  text-decoration: none;
}

.button.primary:hover {
  text-decoration: underline;
}

.button svg {
  width: 1.05em;
  height: 1.05em;
  fill: currentColor;
}

.facts {
  grid-column: 2;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem 2rem;
}

.facts dt {
  color: var(--muted);
  font-size: var(--step--1);
}

.facts time {
  font-variant-numeric: tabular-nums;
}

@media (max-width: 760px) {
  .intro {
    grid-template-columns: minmax(0, 1fr);
  }

  .portrait {
    max-width: 15rem;
  }

  .facts {
    grid-column: 1;
    margin-top: 0.5rem;
  }
}
</style>
