<template>
  <section class="intro" aria-labelledby="name">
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
      <h1 id="name" class="name">Wut Manintu</h1>
      <p class="role">{{ t.intro.role }}</p>
      <p class="lede">{{ t.intro.lede }}</p>
      <p class="background">{{ t.intro.background }}</p>
      <p class="links">
        <a class="button primary" href="mailto:manintu.wut@gmail.com">
          {{ t.intro.email }}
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
  grid-template-columns: 12rem minmax(0, 1fr);
  gap: 2.5rem clamp(2rem, 5vw, 4rem);
  padding: var(--section) var(--gutter);
  border-bottom: 1px solid var(--rule);
  background: var(--band);
}

.portrait {
  margin: 0;
}

.portrait img {
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 5;
  object-fit: cover;
}

.name {
  font-size: var(--step-3);
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.015em;
}

.role {
  margin-top: 0.4rem;
  color: var(--accent);
  font-size: var(--step-1);
  font-weight: 500;
}

.lede {
  max-width: var(--measure);
  margin-top: 1.25rem;
  font-size: var(--step-1);
  line-height: 1.5;
}

.background {
  max-width: var(--measure);
  margin-top: 0.75rem;
  color: var(--muted);
}

.links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.75rem;
}

.button {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.75rem;
  padding: 0.5rem 1.25rem;
  border: 1px solid var(--accent);
  border-radius: 3px;
  font-size: var(--step--1);
  font-weight: 500;
  text-decoration: none;
}

.button:hover {
  text-decoration: underline;
}

.button.primary {
  background: var(--accent);
  color: var(--on-accent);
}

.button svg {
  width: 1.1em;
  height: 1.1em;
  fill: currentColor;
}

.facts {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: repeat(4, auto);
  justify-content: space-between;
  gap: 1.25rem 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--rule);
}

.facts dt {
  color: var(--muted);
  font-size: var(--step--1);
}

.facts dd {
  font-weight: 500;
}

.facts time {
  font-variant-numeric: tabular-nums;
}

@media (max-width: 800px) {
  .facts {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .intro {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.75rem;
  }

  .portrait {
    width: 8rem;
  }
}
</style>
