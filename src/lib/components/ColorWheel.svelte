<script lang="ts">
  import { onMount } from 'svelte';
  import type { ColorWheelState } from '#lib/color-wheel-state.svelte.ts';
  import { pointerToWheelSelection } from '#lib/color/wheel-geometry.ts';
  import { renderColorWheel } from '#lib/color/wheel-renderer.ts';

  let { state }: { state: ColorWheelState } = $props();

  let wheel: HTMLDivElement;
  let canvas: HTMLCanvasElement;

  onMount(() => {
    renderColorWheel(canvas);
  });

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
</style>
