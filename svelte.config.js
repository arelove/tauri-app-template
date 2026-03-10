import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import { fileURLToPath, URL } from "node:url";

export default {
  preprocess: vitePreprocess(),
  kit: undefined,
  compilerOptions: {
    runes: true,
  },
  vitePlugin: {
    inspector: false,
  },
};
