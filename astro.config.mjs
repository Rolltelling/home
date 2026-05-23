import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';
import keystatic from '@keystatic/astro';
import node from '@astrojs/node';

import tailwindcss from '@tailwindcss/vite';
import typography from '@tailwindcss/typography';

export default defineConfig({
  adapter: node({
    mode: 'standalone',
  }),
  output: 'static',
  integrations: [react(), markdoc(), ...(import.meta.env.PROD ? [] : [keystatic()])],
  vite: {
    plugins: [tailwindcss(), typography],
  },
  devToolbar: {
    enabled: false
  }
});
