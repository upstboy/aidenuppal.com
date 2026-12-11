// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import pagefind from 'astro-pagefind';

// https://astro.build/config
export default defineConfig({
  site: 'https://aidenuppal.com',
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [sitemap(), pagefind()],
  // Put the CSS inside each page. Linked CSS files get a new name on every build and the old ones
  // disappear on deploy, so a page someone already had open could load without any styling.
  build: {
    inlineStylesheets: 'always',
  },
});
