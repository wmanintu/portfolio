<template>
  <section id="contact" class="contact" aria-labelledby="contact-title">
    <h2 id="contact-title" class="section-title">{{ t.contact.title }}</h2>

    <p class="invite">{{ t.contact.invite }}</p>
    <a class="email" href="mailto:manintu.wut@gmail.com">
      manintu.wut@gmail.com
    </a>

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
  padding: 0 var(--gutter) clamp(3rem, 6vw, 5rem);
}

.invite {
  max-width: var(--measure);
  margin-top: 1.25rem;
  font-size: var(--step-1);
  line-height: 1.45;
}

.email {
  display: inline-block;
  margin-top: 1rem;
  font-family: var(--display);
  font-size: var(--step-3);
  font-weight: 700;
  font-variation-settings: "wdth" 120;
  line-height: 1.1;
  letter-spacing: -0.02em;
  overflow-wrap: anywhere;
}

@media (max-width: 600px) {
  .email {
    font-size: clamp(1.25rem, 6.4vw, 2rem);
    font-variation-settings: "wdth" 100;
  }
}

.place {
  position: relative;
  margin-top: clamp(2.5rem, 5vw, 4rem);
}

.map {
  height: clamp(18rem, 42vw, 30rem);
  border-radius: 2px;
  background: var(--rule);
}

.zoom {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.75rem;
}

.zoom button {
  padding: 0.45rem 0.9rem;
  border: 1px solid var(--rule);
  border-radius: 999px;
  background: transparent;
  color: var(--ink);
  font-family: var(--display);
  font-size: 0.95rem;
  font-weight: 500;
  font-variation-settings: "wdth" 105;
  cursor: pointer;
}

.zoom button:hover {
  border-color: var(--ink);
}

.zoom button[aria-pressed="true"] {
  border-color: var(--ink);
  background: var(--ink);
  color: var(--paper);
}

/* The marker element is created by Mapbox, outside this component. */
:deep(.home-pin) {
  width: 18px;
  height: 18px;
  border: 3px solid var(--on-accent);
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 0 6px color-mix(in srgb, var(--accent) 35%, transparent);
}
</style>
