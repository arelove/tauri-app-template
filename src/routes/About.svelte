<script lang="ts">
  import { t } from "$lib/stores/locale";
  import { getVersion } from "@tauri-apps/api/app";
  import { onMount } from "svelte";

  let version = $state("...");

  onMount(async () => {
    version = await getVersion();
  });
</script>

<div class="page page-enter">
  <div class="content">
    <h1 class="page-title">{$t("about.title")}</h1>

    <div class="card">
      <div class="app-icon">▲</div>
      <div class="app-info">
        <p class="app-name">Tauri App Template</p>
        <p class="app-version">{$t("about.version")} {version}</p>
        <p class="app-stack">{$t("about.built_with")}</p>
      </div>
    </div>

    <div class="badges">
      <span class="badge">Tauri 2</span>
      <span class="badge">Svelte 5</span>
      <span class="badge">TypeScript</span>
      <span class="badge">UnoCSS</span>
      <span class="badge">Rust</span>
    </div>
  </div>
</div>

<style>
  .page {
    flex: 1;
    padding: 32px;
    overflow-y: auto;
  }

  .content {
    max-width: 480px;
    display: flex;
    flex-direction: column;
    gap: 24px;
  }

  .page-title {
    font-size: 22px;
    font-weight: 700;
    color: var(--color-text);
    letter-spacing: -0.01em;
  }

  .card {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 20px;
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-lg);
  }

  .app-icon {
    font-size: 36px;
    color: var(--color-accent);
    width: 56px;
    height: 56px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: color-mix(in srgb, var(--color-accent) 10%, transparent);
    border-radius: var(--radius-md);
    flex-shrink: 0;
  }

  .app-info {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .app-name {
    font-size: 15px;
    font-weight: 600;
    color: var(--color-text);
  }

  .app-version {
    font-size: 12px;
    color: var(--color-text-muted);
    font-family: "JetBrains Mono", monospace;
  }

  .app-stack {
    font-size: 12px;
    color: var(--color-text-muted);
  }

  .badges {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .badge {
    padding: 4px 10px;
    background: color-mix(in srgb, var(--color-accent) 10%, transparent);
    color: var(--color-accent);
    border-radius: 99px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.02em;
  }
</style>
