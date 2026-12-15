// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const buildDate = new Date().toISOString();

export default defineConfig({
  // Live URL (Cloudflare Workers, free plan).
  site: 'https://srilankaindetail.com',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      serialize(item) {
        const path = new URL(item.url).pathname;
        item.lastmod = buildDate;
        if (path === '/') { item.changefreq = 'weekly'; item.priority = 1.0; }
        else if (path.startsWith('/details/') || path === '/where-to-look/') { item.changefreq = 'monthly'; item.priority = 0.8; }
        else if (path.startsWith('/places/')) { item.changefreq = 'monthly'; item.priority = 0.7; }
        else { item.changefreq = 'yearly'; item.priority = 0.5; }
        return item;
      },
    }),
  ],
  build: { format: 'directory' },
  vite: process.env.LC_VITE_CACHE ? { cacheDir: process.env.LC_VITE_CACHE } : {},
});
