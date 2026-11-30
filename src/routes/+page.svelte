<script lang="ts">
  import ColorWheel from '#lib/components/ColorWheel.svelte';
  import ColorTile from '#lib/components/ColorTile.svelte';
  import SidePanel from '#lib/components/SidePanel.svelte';
  import SpinControls from '#lib/components/SpinControls.svelte'
  import Morph from "#lib/components/Morph.svelte";
  import { ColorWheelState, SCHEMES } from '#lib/color-wheel-state.svelte.ts';
  import { l1, l2, r1, r2, triangle, star, hexagon, circle } from '#lib/shapes.ts';

  const wheel = new ColorWheelState();
  const SNAP = 3;
  const TRANSF = 60;

  let showMorph = $state(false);
  let dragging = false;
</script>

<svelte:window onpointerup={() => (dragging = false)} onpointercancel={() => (dragging = false)} />

<svelte:head>
  <title>Narrativas e Visualidades</title>
  <meta
    name="description"
    content="Explore hues, saturation, and colour harmonies on a mathematical color wheel."
  />
</svelte:head>

<main style:--selected-color={wheel.selectedHex} style:--complementary-color={wheel.oppositeHex}>
    <button class="action-button" onclick={() => showMorph = true}>
            Iniciar
        </button>
    <section class="color-panels" aria-label="Selected and complementary colors">
        <SidePanel color="var(--selected-color)">
            {#if showMorph}
                <Morph
                    from={l1}
                    to={l2}
                    color="var(--complementary-color)"
                    duration={TRANSF}
                />
                <Morph
                    from={triangle}
                    to={star}
                    color="var(--complementary-color)"
                    duration={TRANSF}
                />      
            {/if}
        </SidePanel>
        <SidePanel color="var(--complementary-color)">
            {#if showMorph}
                <Morph
                    from={r1}
                    to={r2}
                    color="var(--selected-color)"
                    duration={TRANSF}
                />
                <Morph
                    from={hexagon}
                    to={circle}
                    color="var(--selected-color)"
                    duration={TRANSF}
                />
            {/if}
        </SidePanel>
    </section>
    <section class="controls">
        <h1>Color Wheel</h1>

        <p class="subtitle">
        Click or drag anywhere inside the wheel to select a color.
        </p>

        <div class="wheel-container">
        <ColorWheel {wheel} />
        </div>

        <label class="scheme">
            Harmony
            <select bind:value={wheel.scheme}>
                {#each Object.entries(SCHEMES) as [value, {label}] (value)}
                <option {value}>{label}</option>
                {/each}
            </select>
        </label>

        <label class="scheme">
            Offset
            <input
                type="range"
                min="-180"
                max="180"
                step="1"
                value={wheel.tilt}
                onpointerdown={() => (dragging = true)}
                oninput={(event) => {
                let value = event.currentTarget.valueAsNumber;
                if (dragging && Math.abs(value) < SNAP) {
                    value = 0;
                    event.currentTarget.value = '0';
                }
                wheel.tilt = value;
                }}
            />
            <output>{wheel.tilt}º</output>
        </label>

        <SpinControls {wheel} />

        <section
            class="palette"
            style:--cols={wheel.palette.length}
            aria-label="Selected color harmony"
            >
            {#each wheel.palette as entry (entry.offset)}
                <ColorTile {entry}/>
            {/each}
        </section>

        <section class="details" aria-live="polite">
            <p>Hue: {Math.round(wheel.hue)}°</p>
            <p>Saturation: {(wheel.saturation * 100).toFixed(1)}%</p>
        </section>
  </section>
</main>

<style>
    .color-panels {
        height: 100dvh;
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .controls {
        min-height: 100dvh;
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
