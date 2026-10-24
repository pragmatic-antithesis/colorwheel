
<script lang="ts">
  let wheel: HTMLDivElement;

  let hue = $state(30);
  let radius = $state(0.8);

  function hsvToHex(h: number, s: number, v = 1): string {
    const c = v * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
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

  function pointAt(angle: number, r: number) {
    const radians = angle * Math.PI / 180;

    return {
      x: 50 + 50 * r * Math.cos(radians),
      y: 50 - 50 * r * Math.sin(radians),
    };
  }

  function selectPoint(event: PointerEvent) {
    const rect = wheel.getBoundingClientRect();

    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);

    const actualRadius = rect.width / 2;
    const distance = Math.hypot(dx, dy);

    // Ignore clicks outside the circle.
    if (distance > actualRadius) return;

    // The center has no defined hue.
    if (distance < 1) {
      radius = 0;
      return;
    }

    radius = distance / actualRadius;

    const angle = Math.atan2(-dy, dx) * 180 / Math.PI;
    hue = ((Math.round(angle) % 360) + 360) % 360;
  }

  let selectedHex = $derived(hsvToHex(hue, radius));
  let oppositeHue = $derived((hue + 180) % 360);
  let oppositeHex = $derived(hsvToHex(oppositeHue, radius));

  let selectedPoint = $derived(pointAt(hue, radius));
  let oppositePoint = $derived(pointAt(oppositeHue, radius));

  async function copyColor(color: string) {
    try {
      await navigator.clipboard.writeText(color);
    } catch {
      // Clipboard access may be unavailable.
    }
  }
</script>

<svelte:head>
  <title>Color Wheel</title>
  <meta
    name="description"
    content="Explore colors and their diametrically opposite hues."
  />
</svelte:head>

<main>
  <h1>Color Wheel</h1>
  <p class="subtitle">
    Click or drag anywhere inside the wheel.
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
    >
      <span class="preview"></span>
      <strong>{selectedHex}</strong>
      <small>Selected color · Copy</small>
    </button>

    <button
      class="swatch"
      style:--swatch={oppositeHex}
      onclick={() => copyColor(oppositeHex)}
    >
      <span class="preview"></span>
      <strong>{oppositeHex}</strong>
      <small>Opposite color · Copy</small>
    </button>
  </section>

  <p class="details">
    Hue: {hue}° · Opposite: {oppositeHue}°
    · Radius: {radius.toFixed(3)}
  </p>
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
  }

  .subtitle,
  .details {
    color: #aaa;
    text-align: center;
    margin: 0;
  }

  .wheel-container {
    width: min(80vw, 440px);
    margin: 1rem 0;
  }

  .wheel {
    width: 100%;
    aspect-ratio: 1;
    position: relative;
    border-radius: 50%;
    overflow: hidden;
    cursor: crosshair;
    touch-action: none;
    user-select: none;

    /*
     * Red is at the right.
     * Hue increases counterclockwise.
     * White at the center represents zero saturation.
     */
    background:
      radial-gradient(
        circle,
        white 0%,
        rgb(255 255 255 / 0%) 100%
      ),
      conic-gradient(
        from 90deg,
        red,
        magenta,
        blue,
        cyan,
        lime,
        yellow,
        red
      );
  }

  .diameter {
    position: absolute;
    left: 0;
    top: 50%;
    width: 100%;
    height: 1px;
    background: rgb(255 255 255 / 35%);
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
