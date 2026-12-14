// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Live URL (Cloudflare Workers, free plan).
  site: 'https://srilankaindetail.com',
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  build: { format: 'directory' },
  vite: process.env.LC_VITE_CACHE ? { cacheDir: process.env.LC_VITE_CACHE } : {},
});
