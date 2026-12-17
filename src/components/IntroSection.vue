<template>
  <section class="intro" aria-labelledby="name">
    <h1 id="name" class="name">
      <span>Wut</span>
      <span>Manintu</span>
    </h1>

    <div class="about">
      <figure v-if="showPhoto" class="portrait">
        <img
          src="https://i.ibb.co/Cb6grB5/IMG-4494-3.jpg"
          alt="Wut Manintu"
          width="400"
          height="500"
          @error="showPhoto = false"
        />
      </figure>

      <div class="about-text">
        <p class="lede">
          I'm a frontend developer in Marietta, Georgia. I build responsive web
          apps with Vue.js, turning ideas into things people can click, and I
          photograph the places I travel to.
        </p>
        <p class="now">
          It's <time :datetime="isoTime">{{ localTime }}</time> in Marietta
          right now.
        </p>
        <p class="links">
          <a href="mailto:manintu.wut@gmail.com">Email me</a>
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
import { ref, onMounted, onBeforeUnmount } from "vue";

const TIME_ZONE = "America/New_York";
const showPhoto = ref(true);
const localTime = ref("");
const isoTime = ref("");

const update = () => {
  const now = new Date();
  localTime.value = now.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: TIME_ZONE,
  });
  isoTime.value = now.toISOString();
};

let timer;
onMounted(() => {
  update();
  timer = setInterval(update, 15000);
});
onBeforeUnmount(() => clearInterval(timer));
</script>

<style scoped>
.intro {
  padding: clamp(2rem, 6vw, 5rem) var(--gutter) clamp(4rem, 9vw, 7rem);
}

/* The one moment of motion: the name stretches from narrow to wide,
   a nod to the spaced-out "W U T" of the old logo. */
.name {
  display: flex;
  flex-direction: column;
  font-family: var(--display);
  font-size: clamp(3.5rem, 13.5vw, 13rem);
  font-weight: 800;
  font-variation-settings: "wdth" 150;
  line-height: 0.88;
  letter-spacing: -0.02em;
  animation: stretch 1.4s cubic-bezier(0.2, 0.7, 0.1, 1) both;
}

@keyframes stretch {
  from {
    font-variation-settings: "wdth" 50;
  }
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

.lede {
  font-size: var(--step-1);
  line-height: 1.45;
}

.now {
  margin-top: 1.25rem;
  color: var(--muted);
  font-style: italic;
}

.now time {
  color: var(--ink);
  font-style: normal;
  font-variant-numeric: tabular-nums;
}

.links {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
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
