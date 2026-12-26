import { ref, computed } from "vue";
import { messages } from "../i18n/messages.js";

export const LOCALES = [
  { code: "en", label: "EN", name: "English" },
  { code: "th", label: "TH", name: "ไทย" },
];

// Shared across components, like the theme.
const locale = ref("en");

// A page with its own title and description in messages.js under `pages`.
let page;

const isSupported = (code) => LOCALES.some((l) => l.code === code);

const applyLocale = () => {
  const all = messages[locale.value];
  const m = all.pages[page] ?? all;
  document.documentElement.lang = locale.value;
  document.title = m.title;
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute("content", m.description);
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

const setLocale = (code) => {
  if (!isSupported(code)) return;
  locale.value = code;
  localStorage.setItem("locale", code);
  applyLocale();
};

const setPage = (name) => {
  page = name;
  applyLocale();
};

// t.value.intro.lede, etc.: the message tree for the current language.
const t = computed(() => messages[locale.value]);

export const useLocale = () => ({ locale, t, setLocale, setPage, initLocale });
