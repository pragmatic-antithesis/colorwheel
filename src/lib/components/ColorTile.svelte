<script lang="ts">
  let { hex, hue, label }: { hex: string; hue: number; label: string } = $props();
</script>

<figure class="tile" style:--swatch={hex}>
  <div class="chip"></div>
  <figcaption>
    <strong>{hex}</strong>
    <small>{label} · {hue}°</small>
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
