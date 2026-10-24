
<script lang="ts">
  let wheel: HTMLDivElement;
  let canvas: HTMLCanvasElement;

  let hue = $state(30);
  let radius = $state(0.8);

  // Convert HSV to an 8-bit RGB hex color.
  // Hue: 0–360, saturation/value: 0–1.
  function hsvToHex(
    h: number,
    s: number,
    v = 1
  ): string {
    h = ((h % 360) + 360) % 360;
    s = Math.max(0, Math.min(1, s));
    v = Math.max(0, Math.min(1, v));

    const c = v * s;
    const x = c * (1 - Math.abs((h / 60) % 2 - 1));
    const m = v - c;

    let r = 0;
    let g = 0;
    let b = 0;

    if (h < 60) {
      [r, g, b] = [c, x, 0];
    } else if (h < 120) {
      [r, g, b] = [x, c, 0];
    } else if (h < 180) {
      [r, g, b] = [0, c, x];
    } else if (h < 240) {
      [r, g, b] = [0, x, c];
    } else if (h < 300) {
      [r, g, b] = [x, 0, c];
    } else {
      [r, g, b] = [c, 0, x];
    }

    const hex = (n: number) =>
      Math.round((n + m) * 255)
        .toString(16)
        .padStart(2, '0');

    return `#${hex(r)}${hex(g)}${hex(b)}`.toUpperCase();
  }

  // Position in percentages relative to the wheel itself.
  function pointAt(angle: number, r: number) {
    const radians = angle * Math.PI / 180;

    return {
      x: 50 + 50 * r * Math.cos(radians),
      y: 50 - 50 * r * Math.sin(radians),
    };
  }

  let oppositeHue = $derived((hue + 180) % 360);

  let selectedHex = $derived(hsvToHex(hue, radius));
  let oppositeHex = $derived(hsvToHex(oppositeHue, radius));

  let selectedPoint = $derived(pointAt(hue, radius));
  let oppositePoint = $derived(pointAt(oppositeHue, radius));

  // Render every wheel pixel using the same HSV conversion.
  function drawWheel() {
    if (!canvas) return;

    const size = 512;
    canvas.width = size;
    canvas.height = size;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const image = ctx.createImageData(size, size);
    const center = size / 2;
    const maxRadius = size / 2;

    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const dx = x + 0.5 - center;
        const dy = center - (y + 0.5);
        const distance = Math.hypot(dx, dy);
        const i = (y * size + x) * 4;

        if (distance > maxRadius) {
          image.data[i + 3] = 0;
          continue;
        }

        const saturation = distance / maxRadius;
        const angle =
          (Math.atan2(dy, dx) * 180 / Math.PI + 360) % 360;

        const hex = hsvToHex(angle, saturation);

        image.data[i] = parseInt(hex.slice(1, 3), 16);
        image.data[i + 1] = parseInt(hex.slice(3, 5), 16);
        image.data[i + 2] = parseInt(hex.slice(5, 7), 16);
        image.data[i + 3] = 255;
      }
    }

    ctx.putImageData(image, 0, 0);
  }

  // The wheel's appearance doesn't depend on the selected point,
  // so render it once when the canvas becomes available.
  $effect(() => {
    drawWheel();
  });

  function selectPoint(event: PointerEvent) {
    const rect = wheel.getBoundingClientRect();

    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);

    // Normalize against the wheel's actual radius.
    const normalizedX = dx / (rect.width / 2);
    const normalizedY = dy / (rect.height / 2);

    const distance = Math.hypot(normalizedX, normalizedY);

    // Ignore points outside the circle.
    if (distance > 1) return;

    // Hue is undefined at the exact center.
    if (distance < 0.002) {
      radius = 0;
      return;
    }

    radius = distance;

    const angle =
      Math.atan2(-normalizedY, normalizedX) * 180 / Math.PI;

    hue = ((Math.round(angle) % 360) + 360) % 360;
  }

  async function copyColor(color: string) {
    try {
      await navigator.clipboard.writeText(color);
    } catch {
      // Clipboard access may be unavailable.
    }
  }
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
    <div
      class="wheel"
      bind:this={wheel}
      role="application"
      aria-label="Interactive HSV color wheel"
      onpointerdown={(event) => {
        wheel.setPointerCapture(event.pointerId);
        selectPoint(event);
      }}
      onpointermove={(event) => {
        if (event.buttons > 0) selectPoint(event);
      }}
    >
      <canvas
        class="wheel-canvas"
        bind:this={canvas}
        aria-hidden="true"
      ></canvas>

      <div class="diameter"></div>

      <div
        class="marker selected"
        style:left="{selectedPoint.x}%"
        style:top="{selectedPoint.y}%"
      ></div>

      <div
        class="marker opposite"
        style:left="{oppositePoint.x}%"
        style:top="{oppositePoint.y}%"
      ></div>

      <div class="center"></div>
    </div>
  </div>

  <section class="colors" aria-label="Selected colors">
    <button
      class="swatch"
      style:--swatch={selectedHex}
      onclick={() => copyColor(selectedHex)}
      aria-label="Copy selected color {selectedHex}"
    >
      <span class="preview"></span>
      <strong>{selectedHex}</strong>
      <small>Selected color · Click to copy</small>
    </button>

    <button
      class="swatch"
      style:--swatch={oppositeHex}
      onclick={() => copyColor(oppositeHex)}
      aria-label="Copy opposite color {oppositeHex}"
    >
      <span class="preview"></span>
      <strong>{oppositeHex}</strong>
      <small>Opposite color · Click to copy</small>
    </button>
  </section>

  <section class="details" aria-live="polite">
    <p>Hue: {hue}°</p>
    <p>Opposite hue: {oppositeHue}°</p>
    <p>Saturation: {(radius * 100).toFixed(1)}%</p>
  </section>

  <button class="copy-both" onclick={() =>
    copyColor(`${selectedHex}\n${oppositeHex}`)}>
    Copy both hex codes
  </button>
</main>

<style>
  :global(*) {
    box-sizing: border-box;
  }

  :global(body) {
    margin: 0;
    background: #15151b;
    color: #f5f5f5;
    font-family: system-ui, sans-serif;
  }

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

  .colors {
    width: min(100%, 440px);
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
  }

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

    .swatch {
      padding: 0.5rem;
    }
  }
</style>
