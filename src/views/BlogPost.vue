<template>
  <main id="main" class="post">
    <article v-if="content" :key="slug">
      <header class="post-header">
        <h1>{{ post[locale].title }}</h1>
        <p class="lede">{{ content.lede }}</p>
        <p class="published">
          {{ t.name.first }} ({{ t.name.nickname }}) {{ t.name.last }},
          <time :datetime="post.date">{{ formatDate(post.date, locale) }}</time>
        </p>
      </header>

      <PostFigure v-if="content.cover" class="cover" v-bind="content.cover" />

      <section v-for="section in content.sections" :key="section.title">
        <h2 class="section-title">{{ section.title }}</h2>
        <template v-for="(block, index) in section.blocks" :key="index">
          <p v-if="typeof block === 'string'">{{ block }}</p>

          <ul v-else-if="block.list">
            <li v-for="item in block.list" :key="item">{{ item }}</li>
          </ul>

          <dl v-else-if="block.terms">
            <div v-for="[term, text] in block.terms" :key="term">
              <dt>{{ term }}</dt>
              <dd>{{ text }}</dd>
            </div>
          </dl>

          <PostFigure v-else-if="block.image" v-bind="block" />

          <p v-else-if="block.link" class="big-link">
            <a :href="block.link" target="_blank" rel="noopener">{{
              block.text
            }}</a>
          </p>

          <ol v-else-if="block.stations" class="stations">
            <li
              v-for="station in block.stations"
              :key="station.name"
              class="station"
              :class="`by-${station.by}`"
            >
              <h3>{{ station.name }}</h3>
              <p class="who">{{ block.who[station.by] }}</p>
              <p class="what">{{ station.text }}</p>
            </li>
          </ol>
        </template>
      </section>

      <footer class="after">
        <p>{{ t.blog.contact }}</p>
        <p class="after-links">
          <a href="mailto:manintu.wut@gmail.com">{{ t.intro.email }}</a>
          <a :href="resumeUrl" download="Wut-Manintu-Resume.pdf">{{
            t.intro.resume
          }}</a>
          <RouterLink :to="{ name: 'blog' }">{{ t.blog.all }}</RouterLink>
        </p>
      </footer>
    </article>
  </main>
</template>

<script setup>
// Draws any post. Its words are in src/posts/content/<slug>.js: a lede, an
// optional cover image, and sections with a title and blocks. A block is
//   "text"                                a paragraph
//   { list: ["…"] }                       a list with bullets
//   { terms: [["name", "text"]] }         names with an explanation
//   { image, width, height, alt, caption }
//   { link: "https://…", text }           one large link
//   { stations: [{ name, by, text }], who }   steps along a line
import { computed, shallowRef, watch } from "vue";
import PostFigure from "../components/PostFigure.vue";
import { useLocale } from "../composables/useLocale.js";
import { findPost, formatDate } from "../posts/index.js";

const props = defineProps({ slug: { type: String, required: true } });

// Each post is loaded only when somebody opens it.
const files = import.meta.glob("../posts/content/*.js", { import: "default" });

const resumeUrl = `${import.meta.env.BASE_URL}wut-manintu-resume.pdf`;

const { locale, t } = useLocale();
const post = computed(() => findPost(props.slug));
const words = shallowRef(null);
const content = computed(() => words.value?.[locale.value]);

watch(
  () => props.slug,
  async (slug) => {
    words.value = null;
    const loaded = await files[`../posts/content/${slug}.js`]();
    if (slug === props.slug) words.value = loaded;
  },
  { immediate: true },
);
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

section {
  margin-top: clamp(3rem, 6vw, 4.5rem);
}

/* Text keeps a readable width. The stations are wider. */
section > p,
section > ul,
section > dl,
section > .section-title {
  max-width: var(--measure);
}

.section-title {
  text-wrap: balance;
}

section > figure {
  max-width: 48rem;
}

section > p,
section > ul,
section > dl {
  margin: 1.1rem 0 0;
}

section > ul {
  padding-left: 1.2rem;
}

section > ul li + li {
  margin-top: 0.4rem;
}

dl > div {
  display: grid;
  grid-template-columns: 9rem minmax(0, 1fr);
  gap: 0 1.5rem;
  padding: 0.6rem 0;
  border-top: 1px solid var(--rule);
}

dl > div:last-child {
  border-bottom: 1px solid var(--rule);
}

dt {
  font-family: var(--display);
  font-size: 1.05rem;
  font-weight: 600;
  font-variation-settings: "wdth" 110;
}

dd {
  margin: 0;
}

.cover {
  max-width: 64rem;
  margin-top: clamp(2rem, 5vw, 3.5rem);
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

.big-link {
  font-family: var(--display);
  font-size: var(--step-1);
  font-weight: 700;
  font-variation-settings: "wdth" 115;
}

.after {
  max-width: var(--measure);
  margin-top: clamp(3rem, 6vw, 4.5rem);
  padding-top: 1.5rem;
  border-top: 1px solid var(--rule);
}

.after-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.5rem;
  margin-top: 0.75rem;
  font-family: var(--display);
  font-size: 1.05rem;
  font-weight: 500;
  font-variation-settings: "wdth" 110;
}

@media (max-width: 480px) {
  .post-header h1 {
    font-size: 2.25rem;
    font-variation-settings: "wdth" 105;
  }

  dl > div {
    grid-template-columns: minmax(0, 1fr);
  }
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
