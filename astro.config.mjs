// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';

// https://astro.build/config: server output with the Node adapter in standalone mode.
export default defineConfig({
  output: 'server',
  adapter: node({ mode: 'standalone' }),
});
