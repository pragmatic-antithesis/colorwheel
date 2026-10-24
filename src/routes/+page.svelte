<script>
	import Wheel from "../app/wheel.svelte";
</script>


<svelte:head>
  <title>Color Wheel</title>
  <meta
    name="description"
    content="An interactive hue color wheel"
  />
</svelte:head>

<main>
    <Wheel />
</main>

<style>
  :global(body) {
    margin: 0;
    font-family: system-ui, sans-serif;
    background: #111217;
    color: #f5f5f5;
  }

  main {
    min-height: 100vh;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 1rem;
    padding: 2rem;
  }
</style>
