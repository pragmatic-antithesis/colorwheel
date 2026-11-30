<script lang="ts">
    import type { Snippet } from "svelte";

    let {
      color,
      children,
    }: {color: string; children?:Snippet } = $props();
</script>

<div class="panel" style:--color={color}>
    {@render children?.()}
</div>

<style>
    .panel {
        background: var(--color);
        display: grid;
        grid-template-rows: repeat(2, minimax(0, 1fr));
        align-items: center;
        justify-items: center;
        min-width: 0;
        min-height: 0;
        gap: 1rem;
        padding: 1rem;
    }
</style>
