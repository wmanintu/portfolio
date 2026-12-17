<template>
  <section id="projects" class="projects" aria-labelledby="projects-title">
    <h2 id="projects-title" class="section-title">Personal projects</h2>

    <ul class="project-list">
      <li v-for="project in projects" :key="project.name" class="project">
        <h3 class="project-name">
          <a :href="project.site" target="_blank" rel="noopener">
            {{ project.name }}
          </a>
        </h3>

        <div class="project-body">
          <p class="summary">{{ project.summary }}</p>
          <p class="detail">{{ project.detail }}</p>

          <p class="stack">
            <span class="visually-hidden">Built with </span>
            {{ project.stack.join(", ") }}
          </p>

          <p class="project-links">
            <a :href="project.site" target="_blank" rel="noopener">
              Visit site<span class="visually-hidden">: {{ project.name }}</span>
            </a>
            <a :href="project.source" target="_blank" rel="noopener">
              Source code<span class="visually-hidden">
                for {{ project.name }}</span
              >
            </a>
          </p>
        </div>
      </li>
    </ul>
  </section>
</template>

<script setup>
const projects = [
  {
    name: "PreOrder",
    site: "https://preorder.wutmanintu.me",
    source: "https://github.com/wmanintu/preorder",
    summary:
      "A real-time ordering board for friends and co-workers. Everyone sees what the others have ordered as it happens, so group orders don't end up with duplicates.",
    detail:
      "People sign in, place their order and watch the list update live. Useful for lunch runs, event planning or any group purchase.",
    stack: ["Vue", "Firebase Auth", "Cloud Firestore", "Element"],
  },
  {
    name: "Photo Gallery",
    site: "https://photos.wutmanintu.me",
    source: "https://github.com/wmanintu/photo-gallery",
    summary:
      "My favorite photos from Thailand's markets, Taiwan's mountains, Korea's cities and the countryside of Georgia, USA.",
    detail:
      "Shot on a Canon Rebel T3i, mostly with a 50mm f/1.8 for portraits and street scenes and a 70–200mm f/4 for landscapes.",
    stack: ["React", "Imgur", "Bulma", "Netlify"],
  },
  {
    name: "YouTube Queue",
    site: "https://music.wutmanintu.me",
    source: "https://github.com/wmanintu/youtube-queue",
    summary:
      "Search YouTube for music and line songs up in a playlist that's saved in your browser.",
    detail:
      "A learning project for working with a third-party API and building a layout that works on any screen size.",
    stack: ["React", "Redux", "YouTube API", "Bootstrap"],
  },
];
</script>

<style scoped>
.projects {
  padding: 0 var(--gutter) clamp(4rem, 9vw, 7rem);
}

.project-list {
  margin: clamp(1.5rem, 3vw, 2.5rem) 0 0;
  padding: 0;
  list-style: none;
}

.project {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: 1rem clamp(1.5rem, 5vw, 5rem);
  padding: clamp(1.75rem, 3.5vw, 2.75rem) 0;
  border-top: 1px solid var(--rule);
}

.project:last-child {
  border-bottom: 1px solid var(--rule);
}

.project-name {
  font-family: var(--display);
  font-size: var(--step-3);
  font-weight: 700;
  font-variation-settings: "wdth" 140;
  line-height: 1;
  letter-spacing: -0.02em;
}

.project-name a {
  color: var(--ink);
  text-decoration: none;
}

.project-name a:hover {
  color: var(--link);
}

.project-body {
  max-width: var(--measure);
}

.summary {
  font-size: var(--step-1);
  line-height: 1.4;
}

.detail {
  margin-top: 0.75rem;
  color: var(--muted);
}

.stack {
  margin-top: 1rem;
  color: var(--muted);
  font-style: italic;
}

.project-links {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  margin-top: 1.25rem;
  font-family: var(--display);
  font-size: 1rem;
  font-weight: 500;
  font-variation-settings: "wdth" 110;
}

@media (max-width: 800px) {
  .project {
    grid-template-columns: 1fr;
  }
}
</style>
