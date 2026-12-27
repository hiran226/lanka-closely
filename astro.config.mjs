// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { rename, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

// Cloudflare serves the nearest 404.html for a missing page, so the Sinhala
// not-found page must sit at /si/404.html rather than /si/404/index.html.
const sinhala404 = {
  name: 'sinhala-404',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const out = fileURLToPath(dir);
      try {
        await rename(`${out}si/404/index.html`, `${out}si/404.html`);
        await rm(`${out}si/404`, { recursive: true, force: true });
      } catch {}
    },
  },
};

const buildDate = new Date().toISOString();

export default defineConfig({
  // Live URL (Cloudflare Workers, free plan).
  site: 'https://srilankaindetail.com',
  trailingSlash: 'ignore',
  integrations: [
    sinhala404,
    sitemap({
      filter: (page) => !page.includes('/404'),
      // English at /, Sinhala at /si/: each URL lists its other-language version
      i18n: { defaultLocale: 'en', locales: { en: 'en', si: 'si' } },
      serialize(item) {
        // priorities follow the page type, whatever the language
        const path = new URL(item.url).pathname.replace(/^\/si(?=\/)/, '');
        item.lastmod = buildDate;
        if (path === '/') { item.changefreq = 'weekly'; item.priority = 1.0; }
        else if (path === '/details/') { item.changefreq = 'weekly'; item.priority = 0.9; }
        else if (path === '/where-to-look/') { item.changefreq = 'weekly'; item.priority = 0.9; }
        else if (path.startsWith('/details/')) { item.changefreq = 'monthly'; item.priority = 0.8; }
        else if (path.startsWith('/places/')) { item.changefreq = 'monthly'; item.priority = 0.7; }
        else if (path === '/beautiful-places/') { item.changefreq = 'weekly'; item.priority = 0.9; }
        else if (path.startsWith('/beautiful-places/')) { item.changefreq = 'monthly'; item.priority = path.split('/').length > 4 ? 0.7 : 0.8; }
        else { item.changefreq = 'yearly'; item.priority = 0.5; }
        return item;
      },
    }),
  ],
  build: { format: 'directory' },
  vite: process.env.LC_VITE_CACHE ? { cacheDir: process.env.LC_VITE_CACHE } : {},
});
