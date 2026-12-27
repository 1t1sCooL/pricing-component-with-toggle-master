import { defineConfig } from 'vitest/config';

import { sharedConfig } from './config/shared-config.ts';

export default defineConfig({
  ...sharedConfig,
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: 'unit',
          include: ['src/**/*.unit.ts', 'config/**/*.unit.ts', 'scripts/**/*.unit.ts'],
          environment: 'node',
        },
      },
      {
        extends: true,
        test: {
          name: 'components',
          include: ['src/**/*.spec.tsx'],
          environment: 'happy-dom',
          setupFiles: ['src/shared/testing/setup.ts'],
        },
      },
      {
        extends: true,
        test: {
          name: 'prerender',
          include: ['src/**/*.ssr.tsx'],
          environment: 'node',
        },
      },
    ],
  },
});
