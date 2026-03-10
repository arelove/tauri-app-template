<script lang="ts">
  import type { Snippet } from "svelte";

  interface Props {
    variant?: "primary" | "ghost" | "danger";
    size?: "sm" | "md" | "lg";
    disabled?: boolean;
    onclick?: () => void;
    children: Snippet;
  }

  let {
    variant = "ghost",
    size = "md",
    disabled = false,
    onclick,
    children,
  }: Props = $props();
</script>

<button
  class="btn btn-{variant} btn-{size}"
  {disabled}
  {onclick}
>
  {@render children()}
</button>

<style>
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    border: none;
    border-radius: var(--radius-md);
    font-family: inherit;
    font-weight: 500;
    cursor: pointer;
    transition: background var(--transition-fast), transform var(--transition-fast), opacity var(--transition-fast);
    white-space: nowrap;
  }

  .btn:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  .btn:not(:disabled):active {
    transform: scale(0.96);
  }

  /* Sizes */
  .btn-sm { padding: 5px 12px; font-size: 12px; }
  .btn-md { padding: 8px 16px; font-size: 13.5px; }
  .btn-lg { padding: 11px 22px; font-size: 15px; }

  /* Variants */
  .btn-primary {
    background: var(--color-accent);
    color: white;
  }
  .btn-primary:not(:disabled):hover {
    background: var(--color-accent-hover);
  }

  .btn-ghost {
    background: transparent;
    color: var(--color-text);
  }
  .btn-ghost:not(:disabled):hover {
    background: var(--color-surface-hover);
  }

  .btn-danger {
    background: #ef4444;
    color: white;
  }
  .btn-danger:not(:disabled):hover {
    background: #dc2626;
  }
</style>
