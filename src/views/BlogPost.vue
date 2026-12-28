<template>
  <main id="main">
    <article v-if="content" :key="slug">
      <header class="post-header">
        <h1 class="headline">{{ post[locale].title }}</h1>
        <p class="lede">{{ content.lede }}</p>
        <p class="published label">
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
        <h2 class="headline">{{ section.title }}</h2>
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

            <p v-else-if="block.link" class="big-link headline">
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
        <p class="headline">{{ t.blog.contact }}</p>
        <p class="links label">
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
  padding: clamp(2rem, 5vw, 4.5rem) var(--gutter) clamp(2rem, 4vw, 3.5rem);
  text-align: center;
}

.post-header h1 {
  max-width: 16ch;
  font-size: clamp(2.7rem, 1.4rem + 5.4vw, 6.8rem);
  line-height: 1;
}

:lang(th) .post-header h1 {
  max-width: 22ch;
  font-size: clamp(2.1rem, 1.2rem + 4vw, 5rem);
  line-height: 1.4;
}

.lede {
  max-width: 42rem;
  margin-top: clamp(1.25rem, 2.5vw, 2rem);
  font-size: 1.3em;
  font-style: italic;
  line-height: 1.4;
  text-wrap: pretty;
}

:lang(th) .lede {
  font-size: 1.15em;
  font-style: normal;
  line-height: 1.7;
}

.published {
  margin-top: 1.25rem;
  color: var(--red-ink);
}

.cover {
  max-width: 76rem;
  margin: 0 auto clamp(2rem, 4vw, 3.5rem);
  padding: 0 var(--gutter);
}

/* One column, as in a magazine story. Pictures and stations are wider. */
.part {
  display: grid;
  grid-template-columns: minmax(0, var(--measure));
  justify-content: center;
  padding: 0 var(--gutter) clamp(2.25rem, 4vw, 3.25rem);
}

.blocks {
  margin-top: 0.8rem;
}

.blocks > * {
  margin: 0;
}

.blocks > * + * {
  margin-top: 1.1rem;
}

/* The story opens with a large letter. Thai marks do not allow one. */
:lang(en) section:first-of-type .blocks > p:first-child::first-letter {
  float: left;
  padding: 0.06em 0.09em 0 0;
  font-family: var(--display);
  font-variation-settings: "opsz" 28;
  font-size: 4.4em;
  font-weight: 500;
  line-height: 0.74;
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
  grid-template-columns: minmax(0, 1fr) auto;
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
  background: var(--red);
}

.station h3 {
  font-family: var(--display);
  font-weight: 500;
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

.what {
  grid-column: 1 / -1;
}

.big-link {
  font-size: var(--step-1);
}

.big-link a {
  text-decoration: underline;
}

.after {
  margin: 0 var(--gutter);
  padding: clamp(2rem, 4vw, 3rem) 0 var(--space);
  border-top: 5px solid var(--ink);
  justify-items: center;
  text-align: center;
}

.links {
  justify-content: center;
  margin-top: 1.5rem;
}

@media (max-width: 480px) {
  dl > div {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
