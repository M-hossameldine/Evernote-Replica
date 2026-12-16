import path from 'node:path';
import { defineConfig } from 'vitest/config';

import configuration from './vite.config.mts';

export default defineConfig({
  ...configuration({ mode: 'test' }),
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: path.resolve(import.meta.dirname, 'test/setupTests.ts'),
    coverage: {
      thresholds: {
        statements: 54.92,
        autoUpdate: true,
      },
      include: ['src/**/*'],
      exclude: [
        'test/**',
        'vite.*.ts',
        '**/*.d.ts',
        '**/*.test.*',
        '**/*.config.*',
        '**/snapshot-tests/**',
        '**/*.solution.tsx',
        '**/coverage/**',
      ],
    },
  },
});
