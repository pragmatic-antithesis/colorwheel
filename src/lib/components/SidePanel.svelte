<script lang="ts">
    import type { Snippet } from "svelte";

    let {
      color,
      side,
      children,
    }: {color: string; side: 'left' | 'right'; children?:Snippet } = $props();
</script>

<div class="panel {side}" style:--color={color}>
    {@render children?.()}
</div>

<style>
    .panel {
        --gap: 0.75rem;
        position: absolute;
        top: 0;
        bottom: 0;
        width: max(0px, min(480px, calc((100vw - 100%) / 2 - var(--gap) - 1rem)));
        overflow: hidden;
        border-radius: 12px;
        background: var(--color);
    }

    .left {
        right: calc(100% + var(--gap));
    }

    .right {
        left: calc(100% + var(--gap));
    }
</style>
