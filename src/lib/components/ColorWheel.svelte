<script lang="ts">
  import type { ColorWheelState } from '#lib/color-wheel-state.svelte.ts';
  import { pointerToWheelSelection } from '#lib/color/wheel-geometry.ts';
  import { renderColorWheel } from '#lib/color/wheel-renderer.ts';

  let { wheel }: { wheel: ColorWheelState } = $props();

  const points = $derived(wheel.palette.map(({ point }) => point));

  function select(event: PointerEvent & { currentTarget: HTMLElement }) {
    const selection = pointerToWheelSelection(
      event.clientX,
      event.clientY,
      event.currentTarget.getBoundingClientRect(),
    );
    if (selection) wheel.select(selection);
  }

function onkeydown(event: KeyboardEvent) {
  const step = event.shiftKey ? 10 : 1;
  const deltas: Record<string, [hue: number, saturation: number]> = {
    ArrowLeft: [-step, 0],
    ArrowRight: [step, 0],
    ArrowUp: [0, step / 100],
    ArrowDown: [0, -step / 100],
  };
  const delta = deltas[event.key];
  if (!delta) return;
  event.preventDefault();
  wheel.nudge(...delta);
}
</script>

<div
  class="wheel"
  role="application"
  aria-label="Interactive HSV color wheel. Arrow keys change hue and saturation."
  tabindex="0"
  {onkeydown}
  onpointerdown={(event) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    select(event);
  }}
  onpointermove={(event) => {
    if (event.buttons > 0) select(event);
  }}
>
  <canvas class="wheel-canvas" {@attach renderColorWheel} aria-hidden="true"></canvas>

  <svg class="gamut" viewBox="0 0 100 100" aria-hidden="true">
    {#if points.length >= 3}
        <polygon points={points.map((p) => `${p.x}, ${p.y}`).join(' ')} class="poly" />
    {:else if points.length === 2}
      <line
        x1={points[0].x} y1={points[0].y}
        x2={points[1].x} y2={points[1].y}
        class="poly"
      />
    {/if}

    {#each wheel.palette as { offset, hex, point } (offset)}
      <circle cx={point.x} cy={point.y} r="1.6" class="vertex" style:fill={hex} />
    {/each}
  </svg>

  <div class="diameter"></div>

  <div
    class="marker selected"
    style:left="{wheel.selectedPoint.x}%"
    style:top="{wheel.selectedPoint.y}%"
  ></div>

  <div
    class="marker opposite"
    style:left="{wheel.oppositePoint.x}%"
    style:top="{wheel.oppositePoint.y}%"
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
