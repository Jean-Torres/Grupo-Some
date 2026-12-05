import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
    // Las ilustraciones SVG se sirven como archivos, no embebidas en el JS.
    assetsInlineLimit: 0,
  },
});
