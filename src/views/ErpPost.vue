<template>
  <main id="main" class="post">
    <article>
      <header class="post-header">
        <h1>{{ post.title }}</h1>
        <p class="lede">{{ post.lede }}</p>
        <p class="published">
          Wut Manintu, <time datetime="2026-12-26">{{ post.published }}</time>
        </p>
      </header>

      <figure class="screenshot">
        <img
          :src="screenshots[locale]"
          :alt="post.imageAlt"
          width="1600"
          height="1000"
        />
        <figcaption>{{ post.caption }}</figcaption>
      </figure>

      <section class="prose">
        <h2 class="section-title">{{ post.app.title }}</h2>
        <p v-for="text in post.app.paragraphs" :key="text">{{ text }}</p>
      </section>

      <section class="line">
        <div class="prose">
          <h2 class="section-title">{{ post.line.title }}</h2>
          <p>{{ post.line.intro }}</p>
        </div>
        <ol class="stations">
          <li
            v-for="station in post.line.stations"
            :key="station.name"
            class="station"
            :class="`by-${station.who}`"
          >
            <h3>{{ station.name }}</h3>
            <p class="who">{{ post.line.whoLabels[station.who] }}</p>
            <p class="what">{{ station.text }}</p>
          </li>
        </ol>
      </section>

      <section class="prose">
        <h2 class="section-title">{{ post.card.title }}</h2>
        <p v-for="text in post.card.paragraphs" :key="text">{{ text }}</p>
      </section>

      <section class="prose">
        <h2 class="section-title">{{ post.rules.title }}</h2>
        <p>{{ post.rules.intro }}</p>
        <ul>
          <li v-for="rule in post.rules.list" :key="rule">{{ rule }}</li>
        </ul>
        <p v-for="text in post.rules.paragraphs" :key="text">{{ text }}</p>
      </section>

      <section class="prose">
        <h2 class="section-title">{{ post.rebuild.title }}</h2>
        <p v-for="text in post.rebuild.paragraphs" :key="text">{{ text }}</p>
      </section>

      <section class="prose">
        <h2 class="section-title">{{ post.limits.title }}</h2>
        <p v-for="text in post.limits.paragraphs" :key="text">{{ text }}</p>
      </section>

      <section class="prose">
        <h2 class="section-title">{{ post.tryIt.title }}</h2>
        <p>{{ post.tryIt.text }}</p>
        <p class="demo-link">
          <a
            href="https://erp-demo-8xag.onrender.com/"
            target="_blank"
            rel="noopener"
            >{{ post.tryIt.link }}</a
          >
        </p>
      </section>
    </article>
  </main>
</template>

<script setup>
import { computed } from "vue";
import { useLocale } from "../composables/useLocale.js";
import { erpPost } from "../i18n/erpPost.js";
import overviewEn from "../assets/erp-overview-en.webp";
import overviewTh from "../assets/erp-overview-th.webp";

const { locale } = useLocale();
const post = computed(() => erpPost[locale.value]);
const screenshots = { en: overviewEn, th: overviewTh };
</script>

<style scoped>
.post {
  padding: clamp(2rem, 6vw, 5rem) var(--gutter) clamp(3rem, 6vw, 5rem);
}

.post-header h1 {
  max-width: 18ch;
  font-family: var(--display);
  font-size: clamp(2.4rem, 1.4rem + 5vw, 5.5rem);
  font-weight: 800;
  font-variation-settings: "wdth" 130;
  line-height: 1;
  letter-spacing: -0.02em;
  text-wrap: balance;
}

/* Thai vowels and tone marks need more room between lines. */
:lang(th) .post-header h1 {
  line-height: 1.25;
}

.lede {
  max-width: var(--measure);
  margin-top: clamp(1.5rem, 3vw, 2.25rem);
  font-size: var(--step-1);
  line-height: 1.45;
}

.published {
  margin-top: 1rem;
  color: var(--muted);
}

.screenshot {
  max-width: 64rem;
  margin: clamp(2rem, 5vw, 3.5rem) 0 0;
}

.screenshot img {
  width: 100%;
  height: auto;
  border: 1px solid var(--rule);
  border-radius: 2px;
}

.screenshot figcaption {
  margin-top: 0.6rem;
  color: var(--muted);
  font-size: 0.95rem;
}

section {
  margin-top: clamp(3rem, 6vw, 4.5rem);
}

.prose {
  max-width: var(--measure);
}

.section-title {
  text-wrap: balance;
}

.prose p,
.prose ul {
  margin: 1.1rem 0 0;
}

.prose ul {
  padding-left: 1.2rem;
}

.prose li + li {
  margin-top: 0.4rem;
}

/* ---------- The line: a rail with one stop for each station ---------- */

.stations {
  max-width: 64rem;
  margin: 2rem 0 0;
  padding: 0;
  list-style: none;
}

.station {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 13rem) 6.5rem minmax(0, 1fr);
  gap: 0.25rem 1.5rem;
  align-items: baseline;
  padding: 0 0 1.75rem 2.25rem;
}

.station::before {
  content: "";
  position: absolute;
  top: 0.9rem;
  bottom: -0.9rem;
  left: 0.5rem;
  width: 2px;
  background: var(--rule);
}

.station:last-child::before {
  display: none;
}

.station::after {
  content: "";
  position: absolute;
  top: 0.4rem;
  left: 0;
  width: calc(1rem + 2px);
  height: calc(1rem + 2px);
  border: 2px solid var(--ink);
  border-radius: 50%;
  background: var(--paper);
}

/* My stations, where work stops until I decide, are filled in. */
.by-me::after {
  background: var(--accent);
}

.station h3 {
  font-family: var(--display);
  font-size: 1.3rem;
  font-weight: 700;
  font-variation-settings: "wdth" 115;
  line-height: 1.3;
}

.who {
  color: var(--muted);
  font-style: italic;
}

.by-me .who {
  color: var(--link);
}

.what {
  max-width: var(--measure);
}

.demo-link {
  font-family: var(--display);
  font-size: var(--step-1);
  font-weight: 700;
  font-variation-settings: "wdth" 115;
}

@media (max-width: 800px) {
  .station {
    grid-template-columns: minmax(0, 1fr) auto;
  }

  .what {
    grid-column: 1 / -1;
  }
}
</style>
