<template>
  <section id="contact" class="contact" aria-labelledby="contact-title">
    <h2 id="contact-title" class="title">{{ t.contact.title }}</h2>
    <p class="title invite">{{ t.contact.invite }}</p>
    <p class="pills">
      <a class="strong" href="mailto:manintu.wut@gmail.com"
        >manintu.wut@gmail.com</a
      >
    </p>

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
    t.value.contact.zoom[zoomLevels[activeZoom.value].key],
  ),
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
  justify-items: center;
  padding-top: var(--space);
  text-align: center;
}

.contact h2 {
  color: var(--muted);
}

.invite {
  max-width: 23ch;
}

:lang(th) .invite {
  max-width: 30ch;
}

.pills {
  margin-top: clamp(1.75rem, 3.5vw, 2.75rem);
}

.place {
  width: 100%;
  margin-top: clamp(2.5rem, 5vw, 4rem);
}

.map {
  height: clamp(18rem, 42vw, 30rem);
  overflow: hidden;
  border-radius: var(--round);
  background: var(--card);
}

.zoom {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 1rem;
}

.zoom button {
  min-height: 2.75rem;
  padding: 0.4rem 1.1rem;
  border: 0;
  border-radius: 999px;
  background: var(--soft);
  color: var(--ink);
  font: 600 1rem var(--font);
  cursor: pointer;
}

.zoom button:hover {
  text-decoration: underline;
}

.zoom button[aria-pressed="true"] {
  background: var(--ink);
  color: var(--paper);
  text-decoration: none;
}

/* The marker element is created by Mapbox, outside this component. */
:deep(.home-pin) {
  width: 18px;
  height: 18px;
  border: 3px solid #ffffff;
  border-radius: 50%;
  background: #141414;
  box-shadow: 0 0 0 6px rgb(20 20 20 / 30%);
}
</style>
