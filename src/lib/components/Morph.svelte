<script lang="ts">
    import { onMount } from "svelte";
    import { gsap } from "gsap";
    import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";

    let {
        from,
        to,
        color,
        duration = 1.5,
        viewBox = "0 0 200 200"
    }: {
        from: string;
        to: string;
        color: string;
        duration?: number;
        viewBox?: string;
    } = $props();

    let shape: SVGPathElement;

    onMount(() => {
        gsap.registerPlugin(MorphSVGPlugin);

        const animation = gsap.to(shape, {
            morphSVG: to,
            duration,
            ease: "power2.inOut"
        });

        return () => animation.kill();
    });
</script>

<svg {viewBox} aria-hidden="true">
    <path
        bind:this={shape}
        d={from}
        fill={color}
    />
</svg>

<style>
    svg {
        display: flex;
    }
</style>
