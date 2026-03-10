import { writable } from "svelte/store";
import { Store } from "@tauri-apps/plugin-store";

export type Theme = "light" | "dark" | "system";

const STORE_KEY = "theme";
let store: Store | null = null;

async function getStore(): Promise<Store> {
  if (!store) store = await Store.load("settings.json");
  return store;
}

function applyTheme(theme: Theme) {
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isDark = theme === "dark" || (theme === "system" && prefersDark);
  document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
}

function createThemeStore() {
  const { subscribe, set, update } = writable<Theme>("system");

  // Sync theme when system preference changes
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    let current: Theme = "system";
    subscribe((v) => (current = v))();
    if (current === "system") applyTheme("system");
  });

  return {
    subscribe,
    async init() {
      const s = await getStore();
      const saved = await s.get<Theme>(STORE_KEY);
      const theme: Theme = saved ?? "system";
      set(theme);
      applyTheme(theme);
    },
    async setTheme(theme: Theme) {
      set(theme);
      applyTheme(theme);
      const s = await getStore();
      await s.set(STORE_KEY, theme);
      await s.save();
    },
  };
}

export const themeStore = createThemeStore();
