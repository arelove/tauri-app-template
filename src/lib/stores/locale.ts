import { writable, derived } from "svelte/store";
import { Store } from "@tauri-apps/plugin-store";

export type Locale = "en" | "ru";

// ─── Translation dictionaries ─────────────────────────────
const translations: Record<Locale, Record<string, string>> = {
  en: {
    // Navigation
    "nav.home": "Home",
    "nav.settings": "Settings",
    "nav.about": "About",

    // Home
    "home.title": "Welcome",
    "home.subtitle": "Your app is ready. Start building something great.",
    "home.cta": "Get Started",

    // Settings
    "settings.title": "Settings",
    "settings.theme": "Theme",
    "settings.theme.light": "Light",
    "settings.theme.dark": "Dark",
    "settings.theme.system": "System",
    "settings.language": "Language",
    "settings.language.en": "English",
    "settings.language.ru": "Russian",

    // About
    "about.title": "About",
    "about.version": "Version",
    "about.built_with": "Built with Tauri + Svelte",
  },
  ru: {
    // Navigation
    "nav.home": "Главная",
    "nav.settings": "Настройки",
    "nav.about": "О приложении",

    // Home
    "home.title": "Добро пожаловать",
    "home.subtitle": "Приложение готово. Начните создавать что-то великое.",
    "home.cta": "Начать",

    // Settings
    "settings.title": "Настройки",
    "settings.theme": "Тема",
    "settings.theme.light": "Светлая",
    "settings.theme.dark": "Тёмная",
    "settings.theme.system": "Системная",
    "settings.language": "Язык",
    "settings.language.en": "Английский",
    "settings.language.ru": "Русский",

    // About
    "about.title": "О приложении",
    "about.version": "Версия",
    "about.built_with": "Создано с Tauri + Svelte",
  },
};

const STORE_KEY = "locale";
let store: Store | null = null;

async function getStore(): Promise<Store> {
  if (!store) store = await Store.load("settings.json");
  return store;
}

function createLocaleStore() {
  const { subscribe, set } = writable<Locale>("en");

  return {
    subscribe,
    async init() {
      const s = await getStore();
      const saved = await s.get<Locale>(STORE_KEY);
      set(saved ?? "en");
    },
    async setLocale(locale: Locale) {
      set(locale);
      const s = await getStore();
      await s.set(STORE_KEY, locale);
      await s.save();
    },
  };
}

export const localeStore = createLocaleStore();

// Reactive translation function
export const t = derived(localeStore, ($locale) => {
  return (key: string, params?: Record<string, string>): string => {
    let text = translations[$locale]?.[key] ?? translations["en"][key] ?? key;
    if (params) {
      for (const [k, v] of Object.entries(params)) {
        text = text.replace(`{{${k}}}`, v);
      }
    }
    return text;
  };
});
