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
        display: flex;
        align-items: center;
        justify-content: center;
        padding-left: 20vw;
        padding-top: 15vh;
    }
</style>
