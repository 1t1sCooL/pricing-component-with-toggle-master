import { fileURLToPath } from 'node:url';

import type { UserConfig } from 'vite';

import { inferno } from './vite-plugin-inferno.ts';

export const sharedConfig = {
  plugins: [inferno()],
  oxc: { exclude: [/\.tsx$/] },
  resolve: {
    alias: { '@': fileURLToPath(new URL('../src', import.meta.url)) },
  },
} satisfies UserConfig;
