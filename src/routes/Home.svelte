<script lang="ts">
  import { t } from "$lib/stores/locale";
</script>

<div class="page page-enter">
  <div class="hero">
    <div class="hero-icon">▲</div>
    <h1 class="hero-title">{$t("home.title")}</h1>
    <p class="hero-subtitle">{$t("home.subtitle")}</p>
    <button class="btn-primary">{$t("home.cta")}</button>
  </div>
</div>

<style>
  .page {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 32px;
  }

  .hero {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
    text-align: center;
    max-width: 400px;
  }

  .hero-icon {
    font-size: 48px;
    color: var(--color-accent);
    line-height: 1;
  }

  .hero-title {
    font-size: 28px;
    font-weight: 700;
    color: var(--color-text);
    letter-spacing: -0.02em;
  }

  .hero-subtitle {
    font-size: 14px;
    color: var(--color-text-muted);
    line-height: 1.6;
  }

  .btn-primary {
    margin-top: 8px;
    padding: 10px 24px;
    background: var(--color-accent);
    color: white;
    border: none;
    border-radius: var(--radius-md);
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: background var(--transition-fast), transform var(--transition-fast);
  }

  .btn-primary:hover {
    background: var(--color-accent-hover);
  }

  .btn-primary:active {
    transform: scale(0.97);
  }
</style>
