## Using colors

In `src/routes/+page.svelte`, the instance `wheel` is the source of reactive values. The `main` element provides those CSS variables for all its childrens:

- `--selected-color`: selected color, including angle adjustment
- `--complementary-color`: complementary color wheel, without angle adjustment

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

## Panels

`SidePanel` accepts a CSS color and optional content. On the page, both panels are within a grid that takes the full window:

```svelte
<SidePanel color="var(--selected-color)>
    <div>Panel content</div>
</SidePanel>
```

You can use the panel somewhere else, importing `SidePanel` from `#lib/components/SidePanel.svelte` and defining it's dimentions on the parent container.
