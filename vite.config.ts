import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  plugins: [
    react(),
    dts({
      insertTypesEntry: true,
    }),
  ],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.tsx'),
      formats: ['es', 'cjs'],
      fileName: format => `index.${format === 'es' ? 'mjs' : 'cjs'}`,
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'next/script'],
      output: {
        // The ad slots use hooks. Rollup drops this directive from source files.
        banner: "'use client';",
        // Node resolves an ESM import only with the extension, because the next
        // package has no "exports". The Pages Router loads this file in Node.
        paths: { 'next/script': 'next/script.js' },
      },
    },
    sourcemap: true,
  },
});
