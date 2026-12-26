import { ref, computed } from "vue";
import { messages } from "../i18n/messages.js";
import { fontsReady } from "../fonts.js";

export const LOCALES = [
  { code: "en", label: "EN", name: "English" },
  { code: "th", label: "TH", name: "ไทย" },
];

// Shared across components, like the theme.
const locale = ref("en");

// The page that is open, when it has its own title: { en: { title, summary }, th }.
let page = null;

const isSupported = (code) => LOCALES.some((l) => l.code === code);

const applyLocale = () => {
  const home = messages[locale.value];
  const own = page?.[locale.value];
  const { first, last } = home.name;
  const title = own ? `${own.title} | ${first} ${last}` : home.title;
  const description = own ? own.summary : home.description;
  document.documentElement.lang = locale.value;
  document.title = title;
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute("content", description);
};

// A saved choice wins; otherwise Thai browsers get Thai.
const initLocale = () => {
  const saved = localStorage.getItem("locale");
  if (isSupported(saved)) {
    locale.value = saved;
  } else {
    locale.value = navigator.language?.toLowerCase().startsWith("th")
      ? "th"
      : "en";
  }
  applyLocale();
};

// The last choice, in case somebody chooses again while the fonts load.
let chosen = null;

const setLocale = async (code) => {
  if (!isSupported(code)) return;
  chosen = code;
  localStorage.setItem("locale", code);
  await fontsReady(code);
  if (chosen !== code) return;
  locale.value = code;
  applyLocale();
};

const setPage = (own) => {
  page = own;
  applyLocale();
};

// t.value.intro.lede, etc.: the message tree for the current language.
const t = computed(() => messages[locale.value]);

export const useLocale = () => ({ locale, t, setLocale, setPage, initLocale });
