// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import alpinejs from '@astrojs/alpinejs';
import htmx from 'astro-htmx';
import node from '@astrojs/node';
import app from './src/integrations/client-app';

import preact from '@astrojs/preact';

// https://astro.build/config
export default defineConfig({
  integrations: [tailwind(), alpinejs(), htmx(), app(), preact()],
  output: 'server',
  adapter: node({
    mode: 'standalone'
  })
});