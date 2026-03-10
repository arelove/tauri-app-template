import { defineConfig, presetUno, presetWebFonts } from "unocss";

export default defineConfig({
  presets: [
    presetUno(),
    presetWebFonts({
      provider: "google",
      fonts: {
        sans: "Inter:400,500,600,700",
        mono: "JetBrains Mono:400,500",
      },
    }),
  ],
  shortcuts: {
    // Layout
    "flex-center": "flex items-center justify-center",
    "flex-between": "flex items-center justify-between",

    // Buttons
    "btn": "inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all duration-150 cursor-pointer select-none",
    "btn-primary": "btn bg-accent text-white hover:bg-accent-hover active:scale-95",
    "btn-ghost": "btn hover:bg-surface-hover active:scale-95",
    "btn-danger": "btn bg-red-500 text-white hover:bg-red-600 active:scale-95",

    // Cards
    "card": "bg-surface rounded-xl border border-border p-4",
    "card-hover": "card hover:border-accent/40 transition-colors duration-150",
  },
  theme: {
    colors: {
      accent: "var(--color-accent)",
      "accent-hover": "var(--color-accent-hover)",
      background: "var(--color-background)",
      surface: "var(--color-surface)",
      "surface-hover": "var(--color-surface-hover)",
      border: "var(--color-border)",
      text: "var(--color-text)",
      "text-muted": "var(--color-text-muted)",
    },
  },
});
