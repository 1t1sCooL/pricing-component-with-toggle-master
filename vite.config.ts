import { defineConfig } from 'vite';

import { sharedConfig } from './config/shared-config.ts';

export default defineConfig({
  ...sharedConfig,
  // base: '/PricingComponentWithToggle/',
});
