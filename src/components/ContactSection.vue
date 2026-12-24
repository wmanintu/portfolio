<template>
  <section id="contact" class="contact" aria-labelledby="contact-title">
    <div>
      <h2 id="contact-title" class="section-title">{{ t.contact.title }}</h2>

      <p class="invite">{{ t.contact.invite }}</p>
      <a class="email" href="mailto:manintu.wut@gmail.com">
        manintu.wut@gmail.com
      </a>
    </div>

    <div v-if="hasMap" class="place">
      <div ref="mapEl" class="map" role="img" :aria-label="mapLabel"></div>

      <div class="zoom" role="group" :aria-label="t.contact.zoomLabel">
        <button
          v-for="(level, index) in zoomLevels"
          :key="level.key"
          type="button"
          :aria-pressed="index === activeZoom"
          @click="zoomTo(index)"
        >
          {{ t.contact.zoom[level.key] }}
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from "vue";
import { useTheme } from "../composables/useTheme.js";
import { useLocale } from "../composables/useLocale.js";

const accessToken = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN;
const hasMap = Boolean(accessToken);
const home = [100.5018, 13.7563]; // Bangkok, Thailand

// Labels come from the translations: t.contact.zoom[key].
const zoomLevels = [
  { key: "city", zoom: 10 },
  { key: "country", zoom: 4.3 },
  { key: "world", zoom: 1.2 },
];

const { isDark } = useTheme();
const { t } = useLocale();
const mapEl = ref(null);
const activeZoom = ref(0);
const mapLabel = computed(() =>
  t.value.contact.mapLabel(
    t.value.contact.zoom[zoomLevels[activeZoom.value].key]
  )
);

const styleFor = (dark) =>
  dark
    ? "mapbox://styles/mapbox/navigation-night-v1"
    : "mapbox://styles/mapbox/light-v11";

let map = null;

onMounted(async () => {
  if (!hasMap) return;
  // Loaded only when needed: Mapbox is large.
  const { default: mapboxgl } = await import("mapbox-gl");
  await import("mapbox-gl/dist/mapbox-gl.css");

  mapboxgl.accessToken = accessToken;
  map = new mapboxgl.Map({
    container: mapEl.value,
    style: styleFor(isDark.value),
    center: home,
    zoom: zoomLevels[0].zoom,
    interactive: false,
    fadeDuration: 0, // no fade-in for labels and symbols
    attributionControl: false,
    logoPosition: "bottom-right",
  });
  map.addControl(new mapboxgl.AttributionControl({ compact: true }));

  const pin = document.createElement("div");
  pin.className = "home-pin";
  new mapboxgl.Marker({ element: pin }).setLngLat(home).addTo(map);
});

onBeforeUnmount(() => map?.remove());

const zoomTo = (index) => {
  activeZoom.value = index;
  // Jump straight to the new zoom, without a flying animation.
  map?.jumpTo({ center: home, zoom: zoomLevels[index].zoom });
};

watch(isDark, (dark) => map?.setStyle(styleFor(dark)));
</script>

<style scoped>
.contact {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  gap: 2rem clamp(1.5rem, 5vw, 4rem);
  padding: var(--section) var(--gutter);
  border-top: 1px solid var(--rule);
  background: var(--band);
}

.invite {
  margin-top: 1rem;
}

.email {
  display: inline-block;
  margin-top: 0.75rem;
  font-weight: 500;
  overflow-wrap: anywhere;
}

.map {
  height: 22rem;
  background: var(--rule);
}

.zoom {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.75rem;
}

.zoom button {
  min-height: 2.5rem;
  padding: 0.35rem 0.9rem;
  border: 1px solid var(--rule);
  border-radius: 3px;
  background: var(--paper);
  color: var(--ink);
  font-size: var(--step--1);
  cursor: pointer;
}

.zoom button:hover {
  border-color: var(--ink);
}

.zoom button[aria-pressed="true"] {
  border-color: var(--accent);
  background: var(--accent);
  color: var(--on-accent);
}

/* The marker element is created by Mapbox, outside this component. */
:deep(.home-pin) {
  width: 18px;
  height: 18px;
  border: 3px solid var(--on-accent);
  border-radius: 50%;
  background: var(--accent);
}

@media (max-width: 800px) {
  .contact {
    grid-template-columns: minmax(0, 1fr);
  }

  .map {
    height: 18rem;
  }
}
</style>
