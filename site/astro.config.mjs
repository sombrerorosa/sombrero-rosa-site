// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://sombrerorosa.com',
  output: 'static',
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('/404') && !page.includes('/404.'),
    }),
  ],
  vite: {
    css: { preprocessorOptions: {} },
  },
});
