// @ts-check
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import alpinejs from '@astrojs/alpinejs';
import htmx from 'astro-htmx';
import node from '@astrojs/node';
import preact from '@astrojs/preact';
import vue from '@astrojs/vue';

const root = import.meta.url;

// https://astro.build/config
export default defineConfig({
  integrations: [
    tailwind(), alpinejs(), htmx(),
    preact({
      compat: true,
      include: ['**/preact/*', '**/mother-islands/*.tsx'],
    }),
    vue({})
  ],
  vite: {
    resolve: {
      alias: {
        '@components': fileURLToPath(new URL('./src/components', root)),
        '@frameworks': fileURLToPath(new URL('./src/frameworks', root)),
        '@layouts': fileURLToPath(new URL('./src/layouts', root)),
        '@lib': fileURLToPath(new URL('./src/lib', root)),
        '@pages': fileURLToPath(new URL('./src/pages', root)),
        '@vendor': fileURLToPath(new URL('./src/vendor', root)),
        '@pizza': fileURLToPath(new URL('./src/vue-apps/pizza-maker', root)),
        '@shared': fileURLToPath(new URL('./src/vue-apps/shared', root)),
      },
    },
    define: {
      'import.meta.env.PUBLIC_ASTRO': JSON.stringify(true),
    },
  },
  server: {
    port: 5555, // Fallback auf Port 4321
    host: true // Hört auf allen Interfaces
  },
  output: 'server',
  adapter: node({
    mode: 'standalone'
  })
});