# Trabalho final da disciplina Narrativas e Visualidades I - 2º semestre 2026

Repositório para apresentação final

## Offline build

 

Run `npm run build:offline` to generate `build-offline/index.html`. Share that file on its own; it opens in a browser without a server or internet connection. This build mounts the existing page directly, while `npm run build` remains the standard SvelteKit build.

 

## Using colors

 

In `src/routes/+page.svelte`, the instance `wheel` is the source of reactive values. The `main` element provides those CSS variables for all its childrens:

 

- `--selected-color`: selected color, including angle adjustment

- `--complementary-color`: complementary color wheel, without angle adjustment

- `--tetradic-90-color`: starts 90° from the wheel's hue and catches the complementary color

- `--tetradic-270-color`: starts 270° from the wheel's hue and catches the selected color

 

Colors change by selecting a position, adjusting or starting a rotation. Use the HTML or CSS variables, including within childs:

 

```svelte

<div class="example">Content</div>

 

<style>

    .example {

        background: var(--selected-color);

        border-color: var(--complementary-color);

    }

</style>

```

 

Within an inline SVG, use the same variables as `fill` and `stroke`:

 

```svelte

<svg viewBox="0 0 100 100" aria-label="Color example">

    <circle cx="50" cy="50" r="40" fill="var(--selected-color)" stroke="var(--complementary-color)" />

</svg>

```

 

Externally loaded SVGs or images do not inherit those variables, you need to use inline SVG for reactive colors

 

To pass it as props to another component, use the same page instance:

 

```svelte

    <SomeComponent color={wheel.selectedHex} accent={wheel.oppositeHex} />

```

 

Acessing other harmony colors, use `wheel.palette`: every entry has `offset`, `hue`, `hex` and `point`. Amount and order depends on chosen harmony. To share more than a color within a component, pass `wheel` as prop, do not create another `ColorWheelState` or it would have a different selection and rotation.

 

For a reusable color independent of the harmony dropdown, create it once next to the wheel in `src/routes/+page.svelte`:

 

```svelte

<script lang="ts">

    const fixed = wheel.createColor(90);

    const catching = wheel.createColor(270, 'selected');

</script>

 

<Morph from={triangle} to={star} color={catching.hex} />

```

 

The first argument is the initial angle from the wheel's hue. Omit the second argument to keep that offset, or use `'selected'` or `'complementary'` to enable catch-up. While the wheel spins, a catching color travels in the same direction at twice its speed, then follows the target after meeting it. Stopping the wheel pauses the catch-up; changing the wheel's direction or speed also affects it. The selected target includes the angle adjustment. The provided tetradic CSS variables use this catch-up behavior, so they no longer remain at 90° or 270° after catching their targets.

 

## Panels

 

`SidePanel` accepts a CSS color and optional content. On the page, both panels are within a grid that takes the full window:

 

```svelte

<SidePanel color="var(--selected-color)>

    <div>Panel content</div>

</SidePanel>

```

 

You can use the panel somewhere else, importing `SidePanel` from `#lib/components/SidePanel.svelte` and defining it's dimentions on the parent container.

 

## Morphing shapes

 

`SidePanel` uses a two-row CSS grid to position its children. Each `Morph` SVG fills its grid cell, while its `viewBox="0 0 100 100"` defines the coordinate system for the paths inside it. The browser preserves the SVG's proportions, so a rectangular cell or a narrow path can still have empty space around the drawing.

 

To replace a shape, add two SVG path strings to `src/lib/shapes.ts`: one for `from` and one for `to`. Prepare both paths in the same 100 by 100 coordinate space, including any desired padding, and apply any editor transforms to the path data before copying it. Using the same scale and position for both paths keeps the morph aligned.

 

Import the paths in `src/routes/+page.svelte` and pass them to `Morph`:

 

```svelte

<Morph from={triangle} to={star} color="var(--complementary-color)" duration={60} />

```

 

`duration` is in seconds. To display more than two shapes per panel, adjust `grid-template-rows` in `SidePanel.svelte` as well.
