// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://kuchen.dev',
  integrations: [mdx(), sitemap({ filter: (page) => !page.includes('/video-uploader/') })],

  vite: {
    plugins: [tailwindcss()],
  },
});
