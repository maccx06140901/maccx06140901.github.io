// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // User site on GitHub Pages; update `site` when the custom domain is bound.
  site: 'https://maccx06140901.github.io',
  // No `base` needed for a <user>.github.io repo. Internal links still go
  // through `withBase()` (src/lib/paths.ts) so adding one later is a one-line change.
  output: 'static',
  trailingSlash: 'always',
  i18n: {
    locales: ['zh-tw', 'en'],
    defaultLocale: 'zh-tw',
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    react(),
    sitemap({
      i18n: {
        defaultLocale: 'zh-tw',
        locales: {
          'zh-tw': 'zh-Hant-TW',
          en: 'en',
        },
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
