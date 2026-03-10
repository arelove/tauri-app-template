<script lang="ts">
  interface Props {
    label?: string;
  }
  let { label }: Props = $props();
</script>

<div class="divider" class:labeled={!!label}>
  {#if label}
    <span class="label">{label}</span>
  {/if}
</div>

<style>
  .divider {
    width: 100%;
    height: 1px;
    background: var(--color-border);
    margin: 8px 0;
  }

  .labeled {
    display: flex;
    align-items: center;
    gap: 10px;
    height: auto;
    background: none;
  }

  .labeled::before,
  .labeled::after {
    content: "";
    flex: 1;
    height: 1px;
    background: var(--color-border);
  }

  .label {
    font-size: 11px;
    font-weight: 600;
    color: var(--color-text-muted);
    text-transform: uppercase;
    letter-spacing: 0.06em;
    white-space: nowrap;
  }
</style>
