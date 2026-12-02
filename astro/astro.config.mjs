import mdx from '@astrojs/mdx';
import { defineConfig } from 'astro/config';

const pagesBase = (process.env.PAGES_BASE ?? '').replace(/\/$/, '');

export default defineConfig({
  site: process.env.PAGES_SITE || undefined,
  base: pagesBase + '/labs',
  output: 'static',
  outDir: '../labs',
  trailingSlash: 'always',
  integrations: [mdx()],
  devToolbar: { enabled: false },
  build: {
    // Jekyll skips underscore-prefixed paths when copying static files.
    assets: 'assets',
    inlineStylesheets: 'never',
  },
});
