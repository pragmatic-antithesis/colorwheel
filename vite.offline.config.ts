import { svelte } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

export default defineConfig({
    root: 'offline',
    plugins: [svelte(), viteSingleFile()],
    build: {
        outDir: '../build-offline',
        emptyOutDir: true,
    }
});
