<script lang="ts">
  import ColorWheel from '#lib/components/ColorWheel.svelte';
  import ColorTile from '#lib/components/ColorTile.svelte';
  import { ColorWheelState, type Scheme } from '#lib/color-wheel-state.svelte.ts';

  const state = new ColorWheelState();

  const schemes: { value: Scheme; label: string }[] = [
    { value: 'complementary', label: 'Complementary (180°)' },
    { value: 'analogous',     label: 'Analogous (±30°)' },
    { value: 'triadic',       label: 'Triadic (120°)' },
    { value: 'tetradic',      label: 'Tetradic (90°)' },
  ];
</script>

<svelte:head>
  <title>Interactive Color Wheel</title>
  <meta
    name="description"
    content="Explore hues, saturation, and colour harmonies on a mathematical color wheel."
  />
</svelte:head>

<main>
  <h1>Color Wheel</h1>

  <p class="subtitle">
    Click or drag anywhere inside the wheel to select a color.
  </p>

  <div class="wheel-container">
    <ColorWheel {state} />
  </div>

  <label class="scheme">
    Harmony
    <select bind:value={state.scheme}>
      {#each schemes as s (s.value)}
        <option value={s.value}>{s.label}</option>
      {/each}
    </select>
  </label>

  <section
    class="palette"
    style:--cols={state.palette.length}
    aria-label="Selected color harmony"
  >
    {#each state.palette as entry, i (entry.hue)}
      <ColorTile
        hex={entry.hex}
        hue={entry.hue}
        label={i === 0 ? 'Selected' : `${Math.round(((entry.hue - state.hue + 540) % 360) - 180)}°`}
      />
    {/each}
  </section>

  <section class="details" aria-live="polite">
    <p>Hue: {state.hue}°</p>
    <p>Saturation: {(state.saturation * 100).toFixed(1)}%</p>
  </section>
</main>

<style>
  main {
    min-height: 100vh;
    padding: 2rem 1rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 1rem;
  }

  h1 { margin: 0; font-size: 2rem; }

  .subtitle { max-width: 36rem; margin: 0; color: #aaa; text-align: center; }

  .wheel-container { width: min(80vw, 440px); margin: 1rem 0; }

  .scheme {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: #aaa;
    font-size: 0.9rem;
  }

  .scheme select {
    padding: 0.4rem 0.6rem;
    border: 1px solid #555;
    border-radius: 6px;
    background: #22222a;
    color: white;
    font: inherit;
  }

  .palette {
    width: min(100%, 440px);
    display: grid;
    grid-template-columns: repeat(var(--cols, 2), minmax(0, 1fr));
    gap: 0.75rem;
  }

  .details {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.5rem 1rem;
    color: #aaa;
    font-size: 0.9rem;
  }

  .details p { margin: 0; }

  @media (max-width: 360px) {
    .palette { gap: 0.4rem; }
  }
</style>
