import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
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
    include: ['test/e2e/**/*.e2e-spec.ts'],
  },
});
