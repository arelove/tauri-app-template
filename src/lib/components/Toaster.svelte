<script lang="ts">
  import { toast, type Toast } from "$lib/stores/toast";

  const icons: Record<Toast["type"], string> = {
    success: "✓",
    error: "✕",
    info: "ℹ",
    warning: "⚠",
  };
</script>

{#if $toast.length > 0}
  <div class="toaster">
    {#each $toast as t (t.id)}
      <div class="toast toast-{t.type}" role="alert">
        <span class="toast-icon">{icons[t.type]}</span>
        <span class="toast-message">{t.message}</span>
        <button class="toast-close" onclick={() => toast.remove(t.id)}>✕</button>
      </div>
    {/each}
  </div>
{/if}

<style>
  .toaster {
    position: fixed;
    bottom: 20px;
    right: 20px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    z-index: 9999;
    pointer-events: none;
  }

  .toast {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 14px;
    border-radius: var(--radius-md);
    font-size: 13px;
    font-weight: 500;
    min-width: 240px;
    max-width: 360px;
    pointer-events: all;
    animation: slideIn 180ms ease forwards;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }

  .toast-success { background: #22c55e; color: white; }
  .toast-error   { background: #ef4444; color: white; }
  .toast-warning { background: #f59e0b; color: white; }
  .toast-info    { background: var(--color-accent); color: white; }

  .toast-icon {
    font-size: 14px;
    flex-shrink: 0;
    font-weight: 700;
  }

  .toast-message {
    flex: 1;
    line-height: 1.4;
  }

  .toast-close {
    background: none;
    border: none;
    color: inherit;
    opacity: 0.7;
    cursor: pointer;
    font-size: 12px;
    padding: 0;
    flex-shrink: 0;
  }

  .toast-close:hover { opacity: 1; }

  @keyframes slideIn {
    from { opacity: 0; transform: translateX(12px); }
    to   { opacity: 1; transform: translateX(0); }
  }
</style>
