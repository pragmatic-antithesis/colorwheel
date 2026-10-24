<script lang="ts">
  import ColorWheel from '#lib/components/ColorWheel.svelte';
  import ColorSwatch from '#lib/components/ColorSwatch.svelte';
  import { ColorWheelState } from '#lib/color-wheel-state.svelte.ts';
  import { copyText } from '#lib/clipboard.ts';

  const state = new ColorWheelState();
</script>

<svelte:head>
  <title>Interactive Color Wheel</title>
  <meta
    name="description"
    content="Explore hues, saturation, and opposite colors on a mathematical color wheel."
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

  <section class="colors" aria-label="Selected colors">
    <ColorSwatch hex={state.selectedHex} description="Selected color" />
    <ColorSwatch hex={state.oppositeHex} description="Opposite color" />
  </section>

  <section class="details" aria-live="polite">
    <p>Hue: {state.hue}°</p>
    <p>Opposite hue: {state.oppositeHue}°</p>
    <p>Saturation: {(state.saturation * 100).toFixed(1)}%</p>
  </section>

  <button
    class="copy-both"
    onclick={() => copyText(`${state.selectedHex}\n${state.oppositeHex}`)}
  >
    Copy both hex codes
  </button>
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

  h1 {
    margin: 0;
    font-size: 2rem;
  }

  .subtitle {
    max-width: 36rem;
    margin: 0;
    color: #aaa;
    text-align: center;
  }

  .wheel-container {
    width: min(80vw, 440px);
    margin: 1rem 0;
  }

  .colors {
    width: min(100%, 440px);
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
  }

  .details {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.5rem 1rem;
    color: #aaa;
    font-size: 0.9rem;
  }

  .details p {
    margin: 0;
  }

  .copy-both {
    padding: 0.7rem 1rem;
    border: 1px solid #555;
    border-radius: 8px;
    background: #292933;
    color: white;
    cursor: pointer;
  }

  .copy-both:hover {
    background: #393945;
  }

  @media (max-width: 360px) {
    .colors {
      gap: 0.5rem;
    }
  }
</style>
