<script lang="ts">
  import { t } from "$lib/stores/locale";
  import { themeStore, type Theme } from "$lib/stores/theme";
  import { localeStore, type Locale } from "$lib/stores/locale";

  const themes: Theme[] = ["light", "dark", "system"];
  const locales: Locale[] = ["en", "ru"];
</script>

<div class="page page-enter">
  <div class="content">
    <h1 class="page-title">{$t("settings.title")}</h1>

    <section class="section">
      <h2 class="section-title">{$t("settings.theme")}</h2>
      <div class="options">
        {#each themes as theme}
          <button
            class="option-btn"
            class:active={$themeStore === theme}
            onclick={() => themeStore.setTheme(theme)}
          >
            {$t(`settings.theme.${theme}`)}
          </button>
        {/each}
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">{$t("settings.language")}</h2>
      <div class="options">
        {#each locales as locale}
          <button
            class="option-btn"
            class:active={$localeStore === locale}
            onclick={() => localeStore.setLocale(locale)}
          >
            {$t(`settings.language.${locale}`)}
          </button>
        {/each}
      </div>
    </section>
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
    gap: 32px;
  }

  .page-title {
    font-size: 22px;
    font-weight: 700;
    color: var(--color-text);
    letter-spacing: -0.01em;
  }

  .section {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .section-title {
    font-size: 12px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--color-text-muted);
  }

  .options {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }

  .option-btn {
    padding: 8px 16px;
    border-radius: var(--radius-md);
    border: 1px solid var(--color-border);
    background: var(--color-surface);
    color: var(--color-text);
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    transition: all var(--transition-fast);
  }

  .option-btn:hover {
    border-color: var(--color-accent);
    color: var(--color-accent);
  }

  .option-btn.active {
    background: color-mix(in srgb, var(--color-accent) 12%, transparent);
    border-color: var(--color-accent);
    color: var(--color-accent);
  }
</style>
