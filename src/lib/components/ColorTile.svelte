<script lang="ts">
    import type { PaletteEntry } from '#lib/color-wheel-state.svelte.ts';

    let { entry }: { entry: PaletteEntry } = $props();

    const label = $derived(
      entry.offset === 0 ? 'Selected' : `${entry.offset > 0 ? '+' : ''}${entry.offset}º`
    );
</script>

<figure class="tile" style:--swatch={entry.hex}>
  <div class="chip"></div>
  <figcaption>
    <strong>{entry.hex}</strong>
    <small>{label} · {Math.round(entry.hue)}°</small>
  </figcaption>
</figure>

<style>
  .tile {
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .chip {
    width: 100%;
    height: 96px;
    border-radius: 10px;
    background: var(--swatch);
    box-shadow: inset 0 0 0 1px rgb(0 0 0 / 20%);
  }

  figcaption {
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
  }

  strong {
    font-size: 1.05rem;
    font-variant-numeric: tabular-nums;
  }

  small {
    color: #aaa;
    font-size: 0.8rem;
  }
</style>
