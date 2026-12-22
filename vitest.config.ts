import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Resolves the path aliases declared in tsconfig.json, including the ones
  // added by `nest g library`. Requires Vite 8, which ships this option.
  resolve: {
    alias: [
      {
        find: /^#app\//,
        replacement: fileURLToPath(new URL('./src/', import.meta.url)),
      },
    ],
    tsconfigPaths: true,
  },
  test: {
    globals: true,
    root: './',
    include: ['test/unit/**/*.spec.ts'],
  },
});
