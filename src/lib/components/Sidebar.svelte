<script lang="ts">
  import { router, type Route } from "$lib/stores/router";
  import { t } from "$lib/stores/locale";

  const navItems: { id: Route; icon: string }[] = [
    { id: "home", icon: "i-carbon-home" },
    { id: "settings", icon: "i-carbon-settings" },
    { id: "about", icon: "i-carbon-information" },
  ];
</script>

<nav class="sidebar">
  <div class="logo">
    <span class="logo-mark">▲</span>
  </div>

  <ul class="nav-list">
    {#each navItems as item}
      <li>
        <button
          class="nav-item"
          class:active={$router === item.id}
          onclick={() => router.navigate(item.id)}
          title={$t(`nav.${item.id}`)}
        >
          <span class="{item.icon} nav-icon" />
          <span class="nav-label">{$t(`nav.${item.id}`)}</span>
        </button>
      </li>
    {/each}
  </ul>
</nav>

<style>
  .sidebar {
    width: var(--sidebar-width);
    height: 100%;
    background: var(--color-surface);
    border-right: 1px solid var(--color-border);
    display: flex;
    flex-direction: column;
    padding: 12px 8px;
    gap: 4px;
    flex-shrink: 0;
  }

  .logo {
    height: 40px;
    display: flex;
    align-items: center;
    padding: 0 8px;
    margin-bottom: 8px;
    font-size: 18px;
    font-weight: 700;
    color: var(--color-accent);
  }

  .nav-list {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 2px;
    flex: 1;
  }

  .nav-item {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 10px;
    border-radius: var(--radius-md);
    border: none;
    background: transparent;
    color: var(--color-text-muted);
    font-size: 13.5px;
    font-weight: 500;
    cursor: pointer;
    transition: background var(--transition-fast), color var(--transition-fast);
    text-align: left;
  }

  .nav-item:hover {
    background: var(--color-surface-hover);
    color: var(--color-text);
  }

  .nav-item.active {
    background: color-mix(in srgb, var(--color-accent) 12%, transparent);
    color: var(--color-accent);
  }

  .nav-icon {
    font-size: 16px;
    flex-shrink: 0;
  }
</style>
