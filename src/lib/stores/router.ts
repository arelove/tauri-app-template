import { writable } from "svelte/store";

export type Route = "home" | "settings" | "about";

function createRouter() {
  const { subscribe, set } = writable<Route>("home");

  return {
    subscribe,
    navigate(route: Route) {
      set(route);
    },
  };
}

export const router = createRouter();
