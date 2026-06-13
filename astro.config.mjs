// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import alpinejs from '@astrojs/alpinejs';
import htmx from 'astro-htmx';
import node from '@astrojs/node';
// import app from './src/integrations/client-app';
import preact from '@astrojs/preact';
import vue from '@astrojs/vue';

// https://astro.build/config
export default defineConfig({
  integrations: [
    tailwind(), alpinejs(), htmx(),
    preact({
      compat: true,
      // devtools: true,
      include: ['**/preact/*'],
    }),
    vue({
      // devtools: true,
    })
  ],
  server: {
    port: 5555, // Fallback auf Port 4321
    host: true // Hört auf allen Interfaces
  },
  output: 'server',
  adapter: node({
    mode: 'standalone'
  })
});