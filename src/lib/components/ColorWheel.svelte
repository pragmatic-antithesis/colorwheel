<script lang="ts">
  import { onMount } from 'svelte';
  import type { ColorWheelState } from '#lib/color-wheel-state.svelte.ts';
  import { pointOnWheel, pointerToWheelSelection } from '#lib/color/wheel-geometry.ts';
  import { renderColorWheel } from '#lib/color/wheel-renderer.ts';

  let { state }: { state: ColorWheelState } = $props();

  let wheel: HTMLDivElement;
  let canvas: HTMLCanvasElement;

  onMount(() => {
    renderColorWheel(canvas);
  });


  const vertices = $derived(
      state.palette.map((entry) => pointOnWheel(entry.hue, state.saturation)),
    );

    const pointsAttr = $derived(
      vertices.map((p) => `${p.x},${p.y}`).join(' '),
    );

    function updateSelection(event: PointerEvent) {
      const selection = pointerToWheelSelection(
        event.clientX,
        event.clientY,
        wheel.getBoundingClientRect(),
      );
      if (selection) state.select(selection);
    }
</script>

<div
  class="wheel"
  bind:this={wheel}
  role="application"
  aria-label="Interactive HSV color wheel"
  onpointerdown={(event) => {
    wheel?.setPointerCapture(event.pointerId);
    updateSelection(event);
  }}
  onpointermove={(event) => {
    if (event.buttons > 0) updateSelection(event);
  }}
>
  <canvas class="wheel-canvas" bind:this={canvas} aria-hidden="true"></canvas>

  <svg class="gamut" viewBox="0 0 100 100" aria-hidden="true">
    {#if vertices.length >= 3}
      <polygon points={pointsAttr} class="poly" />
    {:else if vertices.length === 2}
      <line
        x1={vertices[0].x} y1={vertices[0].y}
        x2={vertices[1].x} y2={vertices[1].y}
        class="poly"
      />
    {/if}

    {#each vertices as p, i (i)}
      <circle cx={p.x} cy={p.y} r="1.6" class="vertex" style:fill={state.palette[i].hex} />
    {/each}
  </svg>

  <div class="diameter"></div>

  <div
    class="marker selected"
    style:left="{state.selectedPoint.x}%"
    style:top="{state.selectedPoint.y}%"
  ></div>

  <div
    class="marker opposite"
    style:left="{state.oppositePoint.x}%"
    style:top="{state.oppositePoint.y}%"
  ></div>

  <div class="center"></div>
</div>

<style>
  .wheel {
    position: relative;
    width: 100%;
    aspect-ratio: 1;
    border-radius: 50%;
    overflow: hidden;
    cursor: crosshair;
    touch-action: none;
    user-select: none;
    background: #fff;
  }

  .wheel-canvas {
    display: block;
    width: 100%;
    height: 100%;
  }

  .diameter {
    position: absolute;
    left: 0;
    top: 50%;
    width: 100%;
    height: 1px;
    background: rgb(255 255 255 / 45%);
    pointer-events: none;
  }

  .marker {
    position: absolute;
    width: 18px;
    height: 18px;
    border: 3px solid white;
    border-radius: 50%;
    transform: translate(-50%, -50%);
    box-shadow: 0 0 0 1px #222, 0 0 5px #000;
    pointer-events: none;
    z-index: 2;
  }

  .marker.selected {
    background: #111;
  }

  .marker.opposite {
    background: white;
    border-color: #111;
    box-shadow: 0 0 0 2px white, 0 0 5px #000;
  }

  .center {
    position: absolute;
    width: 5px;
    height: 5px;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    border-radius: 50%;
    background: #111;
    border: 1px solid white;
    pointer-events: none;
  }

  .gamut {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 1;
    }

    .poly {
      fill: rgb(255 255 255 / 8%);
      stroke: rgb(255 255 255 / 85%);
      stroke-width: 0.5;
      stroke-linejoin: round;
      /* Halo keeps the stroke readable on light hues like yellow. */
      filter: drop-shadow(0 0 0.6px rgb(0 0 0 / 80%));
    }

    .vertex {
      stroke: white;
      stroke-width: 0.4;
      filter: drop-shadow(0 0 0.5px rgb(0 0 0 / 80%));
    }
</style>
