<template>
  <main id="main">
    <article v-if="content" :key="slug">
      <header class="post-header">
        <h1 class="serif">{{ post[locale].title }}</h1>
        <p class="lede">{{ content.lede }}</p>
        <p class="published">
          {{ t.name.first }} ({{ t.name.nickname }}) {{ t.name.last }},
          <time :datetime="post.date">{{ formatDate(post.date, locale) }}</time>
        </p>
      </header>

      <PostFigure v-if="content.cover" class="cover" v-bind="content.cover" />

      <section
        v-for="section in content.sections"
        :key="section.title"
        class="part"
      >
        <h2 class="serif">{{ section.title }}</h2>
        <div class="blocks">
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
        </div>
      </section>

      <footer class="part after">
        <p class="serif">{{ t.blog.contact }}</p>
        <p class="pills">
          <a class="pill" href="mailto:manintu.wut@gmail.com">{{
            t.intro.email
          }}</a>
          <a class="pill" :href="resumeUrl" download="Wut-Manintu-Resume.pdf">{{
            t.intro.resume
          }}</a>
          <RouterLink class="pill" :to="{ name: 'blog' }">{{
            t.blog.all
          }}</RouterLink>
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
import { computed } from "vue";
import PostFigure from "../components/PostFigure.vue";
import { useLocale } from "../composables/useLocale.js";
import { findPost, formatDate } from "../posts/index.js";
import { loadedPost } from "../posts/load.js";

const props = defineProps({ slug: { type: String, required: true } });

const resumeUrl = `${import.meta.env.BASE_URL}wut-manintu-resume.pdf`;

const { locale, t } = useLocale();
const post = computed(() => findPost(props.slug));
const content = computed(() => loadedPost(props.slug)?.[locale.value]);
</script>

<style scoped>
.post-header {
  display: grid;
  justify-items: center;
  padding: clamp(1.5rem, 4vw, 3.5rem) var(--gutter) clamp(2.5rem, 5vw, 4.5rem);
  text-align: center;
}

.post-header h1 {
  max-width: 17ch;
  font-size: clamp(2.5rem, 1.2rem + 5.6vw, 7rem);
  line-height: 1;
  letter-spacing: -0.04em;
  text-wrap: balance;
}

:lang(th) .post-header h1 {
  max-width: 22ch;
  font-size: clamp(2.1rem, 1.2rem + 4vw, 5rem);
  line-height: 1.4;
  letter-spacing: 0;
}

.lede {
  max-width: 44rem;
  margin-top: clamp(1.5rem, 3vw, 2.25rem);
  font-size: 1.25em;
  line-height: 1.5;
  text-wrap: pretty;
}

.published {
  margin-top: 1rem;
  color: var(--muted);
}

.cover {
  margin: 0 var(--gutter) clamp(2.5rem, 5vw, 4rem);
  padding: 0;
}

.cover :deep(img) {
  padding: clamp(1rem, 5vw, 4.5rem) clamp(1rem, 6vw, 6rem) 0;
  border: 0;
  background: var(--lilac);
}

/* The title of a section stands beside its text. */
.part {
  grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
  padding-bottom: clamp(2.5rem, 5vw, 4.5rem);
}

.part > .serif {
  font-size: var(--step-1);
  text-wrap: balance;
}

.blocks {
  padding-top: 0.3rem;
}

.blocks > * {
  margin: 0;
}

.blocks > * + * {
  margin-top: 1.1rem;
}

/* Text keeps a readable width. Pictures and stations are wider. */
.blocks > p,
.blocks > ul,
.blocks > dl {
  max-width: var(--measure);
}

.blocks > ul {
  padding-left: 1.2rem;
}

.blocks > ul li + li {
  margin-top: 0.4rem;
}

.blocks > figure + *,
.blocks > * + figure {
  margin-top: 1.75rem;
}

dl > div {
  display: grid;
  grid-template-columns: 8rem minmax(0, 1fr);
  gap: 0 1.5rem;
  padding: 0.7rem 0;
  border-top: 1px solid var(--rule);
}

dl > div:last-child {
  border-bottom: 1px solid var(--rule);
}

dt {
  font-weight: 600;
}

dd {
  margin: 0;
}

/* ---------- The line: a rail with one stop for each station ---------- */

.stations {
  padding: 0;
  list-style: none;
}

.station {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 10rem) 6rem minmax(0, 1fr);
  gap: 0.25rem 1.25rem;
  align-items: baseline;
  padding: 0 0 1.75rem 2.25rem;
}

.station::before {
  content: "";
  position: absolute;
  top: 0.9rem;
  bottom: -0.9rem;
  left: 0.5rem;
  width: 1px;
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
  width: calc(1rem + 1px);
  height: calc(1rem + 1px);
  border: 1px solid var(--ink);
  border-radius: 50%;
  background: var(--paper);
}

/* My stations, where work stops until I decide, are filled in. */
.by-me::after {
  background: var(--orange);
}

.station h3 {
  font-family: var(--display);
  font-size: 1.4rem;
  line-height: 1.3;
}

.who {
  color: var(--muted);
}

.by-me .who {
  color: var(--ink);
  font-weight: 600;
}

.big-link {
  font-family: var(--display);
  font-size: var(--step-1);
}

.after {
  align-items: center;
  padding-bottom: var(--space);
}

@media (max-width: 1000px) {
  .station {
    grid-template-columns: minmax(0, 1fr) auto;
  }

  .what {
    grid-column: 1 / -1;
  }
}

@media (max-width: 800px) {
  .part {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (max-width: 480px) {
  dl > div {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
