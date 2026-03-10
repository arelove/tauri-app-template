<script lang="ts">
  import { onMount } from "svelte";
  import Titlebar from "$lib/components/Titlebar.svelte";
  import Sidebar from "$lib/components/Sidebar.svelte";
  import Toaster from "$lib/components/Toaster.svelte";
  import Home from "./routes/Home.svelte";
  import Settings from "./routes/Settings.svelte";
  import About from "./routes/About.svelte";
  import { router } from "$lib/stores/router";
  import { themeStore } from "$lib/stores/theme";
  import { localeStore } from "$lib/stores/locale";

  const pages = { home: Home, settings: Settings, about: About };

  onMount(async () => {
    await Promise.all([themeStore.init(), localeStore.init()]);
  });
</script>

<div class="app-shell">
  <Titlebar />
  <div class="app-body">
    <Sidebar />
    <main class="app-main">
      {#key $router}
        <svelte:component this={pages[$router]} />
      {/key}
    </main>
  </div>
</div>

<Toaster />

<style>
  .app-shell {
    height: 100vh;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  .app-body {
    flex: 1;
    display: flex;
    overflow: hidden;
  }

  .app-main {
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    background: var(--color-background);
  }
</style>
