import { defineConfig } from "vite";
import react from '@vitejs/plugin-react';
import { themeScript } from '@misty-ds/tokens/theme';
import { THEME_STORAGE_KEY } from './src/theme/storageKey.js';

// Fija el tema antes del primer pintado para que la página no parpadee con el equivocado.
const inlineTheme = {
    name: 'inline-theme',
    transformIndexHtml: () => [
        { tag: 'script', children: themeScript({ storageKey: THEME_STORAGE_KEY }), injectTo: 'head' },
    ],
};

export default defineConfig({
    base: '/taoreta-ed/',
    plugins: [react(), inlineTheme],
    build:{
        outDir: 'dist'
    }
})
