import { defineConfig } from 'vite';

// base './' para que la web funcione en cualquier carpeta o en Vercel
export default defineConfig({
  base: './',
  build: { outDir: 'dist', assetsInlineLimit: 0 },
});
