<template>
  <section id="contact" class="band" aria-labelledby="contact-title">
    <h2 id="contact-title" class="label">{{ t.contact.title }}</h2>
    <p class="serif invite">{{ t.contact.invite }}</p>
    <a class="pill" href="mailto:manintu.wut@gmail.com"
      >manintu.wut@gmail.com</a
    >
  </section>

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
.invite {
  max-width: 22ch;
  font-size: clamp(2rem, 1.2rem + 3.4vw, 4.6rem);
  line-height: 1.08;
  text-align: center;
  text-wrap: balance;
}

:lang(th) .invite {
  max-width: 28ch;
  font-size: clamp(1.7rem, 1.1rem + 2.4vw, 3.4rem);
}

.place {
  margin: var(--space) var(--gutter);
}

.map {
  height: clamp(18rem, 36vw, 30rem);
  background: var(--lilac);
}

.zoom {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.75rem;
}

.zoom button {
  min-height: 2.5rem;
  padding: 0.35rem 1.1rem;
  border: 1px solid var(--ink);
  border-radius: 999px;
  background: transparent;
  color: var(--ink);
  font: 600 0.85rem var(--text);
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

.band {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: clamp(1.5rem, 3vw, 2.5rem);
  padding: clamp(3.5rem, 8vw, 7rem) var(--gutter);
  background: var(--lilac);
  color: var(--on-color);
}

.band .pill {
  text-transform: none;
}

.band .pill:hover {
  background: var(--on-color);
  color: var(--lilac);
}

/* The marker element is created by Mapbox, outside this component. */
:deep(.home-pin) {
  width: 18px;
  height: 18px;
  border: 3px solid var(--on-color);
  border-radius: 50%;
  background: var(--lime);
  box-shadow: 0 0 0 6px color-mix(in srgb, var(--lime) 35%, transparent);
}
</style>
