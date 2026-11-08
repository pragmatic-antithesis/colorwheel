<script lang="ts">
    import type { ColorWheelState } from "#lib/color-wheel-state.svelte.ts";

    let { wheel }: { wheel: ColorWheelState } = $props();

    const MIN_SPEED = 0.1;
    const MAX_SPEED = 360;

    const speedToSlider = (speed: number) => Math.log(speed / MIN_SPEED) / Math.log(MAX_SPEED / MIN_SPEED);
    const sliderToSpeed = (t: number) => MIN_SPEED * (MAX_SPEED / MIN_SPEED) ** t;

    $effect(() => {
      if (!wheel.spinning) return;

      let last = performance.now();
      let frame = requestAnimationFrame(function loop(now) {
        wheel.advance((now - last) / 1000);
        last = now;
        frame = requestAnimationFrame(loop);
      });

      return () => cancelAnimationFrame(frame);
    });
</script>

<fieldset class="spin">
    <legend>Spin</legend>

    <label class="row">
        <input
            type="checkbox"
            checked={wheel.spinRadius === null}
            onchange={(event) => (wheel.spinRadius = event.currentTarget.checked ? null : wheel.saturation)}
        />
        Use selected radius
    </label>

    <label class="row">
        Radius
        <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            disabled={wheel.spinRadius === null}
            bind:value={
                () => wheel.spinRadius ?? wheel.saturation,
                (value) => (wheel.spinRadius = value)
            }
        />
        <output>{((wheel.spinRadius ?? wheel.saturation) * 100).toFixed(0)}%</output>
    </label>

    <label class="row">
        Speed
        <input
            type="range"
            min="0"
            max="1"
            step="0.001"
            bind:value={() => speedToSlider(wheel.speed), (t) => (wheel.speed = sliderToSpeed(t))}
        />
        <output>{wheel.speed < 10 ? wheel.speed.toFixed(1) : Math.round(wheel.speed)}º/s</output>
    </label>

    <div class="row" role="radiogroup" aria-label="Direction">
        Direction
        <label>
            <input type="radio" value="counterclockwise" bind:group={wheel.direction} />
            Counterclockwise
        </label>
        <label>
            <input type="radio" value="clockwise" bind:group={wheel.direction} />
            Clockwise
        </label>
    </div>

    <button type="button" onclick={() => (wheel.spinning ? wheel.stopSpin() : wheel.startSpin())}>
        {wheel.spinning ? 'Stop' : 'Start'}
    </button>
</fieldset>

<style>
    .spin {
        width: min(100%, 440px);
        display: flex;
        flex-direction: column;
        gap: 0.6rem;
        margin: 0;
        padding: 0.75rem 1 rem;
        border: 1px solid #444;
        border-radius: 12px;
        color: #aaa;
        font-size: 0.9rem;
    }

    .row {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }

    .row input[type='range'] {
        flex: 1;
        min-width: 0;
    }

    output {
        min-width: 3.5rem;
        text-align: right;
        font-variant-numeric: tabular-nums;
    }

    button {
        padding: 0.5rem 0.75rem;
        border: 1px solid #555;
        border-radius: 6px;
        background: #22222a;
        color: white;
        font: inherit;
        cursor: pointer;
    }

    button:hover {
        border-color: #aaa;
    }
</style>
