<script lang="ts">
  import { getCurrentWindow } from "@tauri-apps/api/window";

  const appWindow = getCurrentWindow();

  async function minimize() { await appWindow.minimize(); }
  async function maximize() { await appWindow.toggleMaximize(); }
  async function close() { await appWindow.close(); }
</script>

<div class="titlebar" data-tauri-drag-region>
  <div class="titlebar-title" data-tauri-drag-region>
    Tauri App
  </div>
  <div class="titlebar-controls">
    <button class="titlebar-btn minimize" onclick={minimize} aria-label="Minimize">
      <span class="i-carbon-subtract" />
    </button>
    <button class="titlebar-btn maximize" onclick={maximize} aria-label="Maximize">
      <span class="i-carbon-maximize" />
    </button>
    <button class="titlebar-btn close" onclick={close} aria-label="Close">
      <span class="i-carbon-close" />
    </button>
  </div>
</div>

<style>
  .titlebar {
    height: var(--titlebar-height);
    background: var(--color-surface);
    border-bottom: 1px solid var(--color-border);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 12px 0 16px;
    -webkit-app-region: drag;
    flex-shrink: 0;
  }

  .titlebar-title {
    font-size: 12px;
    font-weight: 600;
    color: var(--color-text-muted);
    letter-spacing: 0.02em;
  }

  .titlebar-controls {
    display: flex;
    gap: 2px;
    -webkit-app-region: no-drag;
  }

  .titlebar-btn {
    width: 28px;
    height: 22px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: none;
    background: transparent;
    color: var(--color-text-muted);
    border-radius: var(--radius-sm);
    cursor: pointer;
    font-size: 13px;
    transition: background var(--transition-fast), color var(--transition-fast);
  }

  .titlebar-btn:hover {
    background: var(--color-surface-hover);
    color: var(--color-text);
  }

  .titlebar-btn.close:hover {
    background: #ef4444;
    color: white;
  }
</style>
