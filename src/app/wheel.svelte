<script lang="ts">
  let rotation = $state(0);
</script>

<div
  class="wheel"
  style={`--rotation: ${rotation}deg`}
  role="img"
  aria-label="Circular spectrum of hues"
>
  <div class="center">
    <span>{rotation}°</span>
    <small>Rotation</small>
  </div>
</div>

<label for="rotation">
  Rotate wheel: {rotation}°
</label>
<input
  id="rotation"
  type="range"
  min="0"
  max="359"
  bind:value={rotation}
/>

<style>
    .wheel {
      width: min(70vw, 420px);
      aspect-ratio: 1;
      border-radius: 50%;
      background: conic-gradient(
        from var(--rotation),
        red,
        magenta,
        blue,
        cyan,
        lime,
        yellow,
        red
      );
      display: grid;
      place-items: center;
    }

    .center {
      width: 30%;
      aspect-ratio: 1;
      border-radius: 50%;
      background: #111217;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }

    .center span {
      font-size: 1.5rem;
      font-weight: 600;
    }

    .center small {
      color: #aaa;
    }

    label {
      margin-top: 0.5rem;
    }

    input {
      width: min(70vw, 420px);
      accent-color: #a78bfa;
    }
</style>
