<script lang="ts">
  import { copyText } from '#lib/clipboard.ts';

  let { hex, description }: { hex: string; description: string } = $props();
</script>

<button
  class="swatch"
  style:--swatch={hex}
  onclick={() => copyText(hex)}
  aria-label="Copy {description.toLowerCase()} {hex}"
>
  <span class="preview"></span>
  <strong>{hex}</strong>
  <small>{description} · Click to copy</small>
</button>

<style>
  .swatch {
    min-width: 0;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 0.5rem;
    padding: 0.75rem;
    border: 1px solid #444;
    border-radius: 12px;
    background: #22222a;
    color: white;
    text-align: left;
    cursor: pointer;
  }

  .swatch:hover {
    border-color: #aaa;
  }

  .preview {
    display: block;
    width: 100%;
    height: 64px;
    border-radius: 6px;
    background: var(--swatch);
  }

  .swatch strong {
    font-size: 1.1rem;
  }

  .swatch small {
    color: #aaa;
    line-height: 1.4;
  }

  @media (max-width: 360px) {
    .swatch {
      padding: 0.5rem;
    }
  }
</style>
