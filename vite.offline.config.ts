import { svelte } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

const isGitHubPages = process.env.GITHUB_PAGES === 'true';

export default defineConfig({
    root: 'offline',
    base: isGitHubPages ? '/visualidades/' : './',
    plugins: [svelte(), viteSingleFile()],
    build: {
        outDir: '../build-offline',
        emptyOutDir: true,
    }
});
