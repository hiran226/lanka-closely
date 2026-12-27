// "Save for offline": store every page, plus one sensible size of each image, on this device.
const PAGES = 'lc-pages-v2';
const ASSETS = 'lc-assets-v2';
const FLAG = 'lc-offline-saved';

const supported = 'serviceWorker' in navigator && 'caches' in window;

export function registerSW() {
  if (!supported) return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}

function pickFromSrcset(srcset: string, target = 900): string | null {
  const opts = srcset
    .split(',')
    .map((s) => s.trim().split(/\s+/))
    .map(([u, w]) => ({ u, w: parseInt(w) || 0 }))
    .filter((o) => o.u);
  if (!opts.length) return null;
  opts.sort((a, b) => Math.abs(a.w - target) - Math.abs(b.w - target));
  return opts[0].u;
}

function fontUrls(css: string): string[] {
  return [...css.matchAll(/url\(\s*['"]?(\/[^'")\s]+\.woff2)['"]?\s*\)/g)].map((m) => m[1]);
}

async function saveAll(listUrl: string, onProgress: (done: number, total: number) => void) {
  const { pages } = await fetch(listUrl, { cache: 'no-store' }).then((r) => r.json());
  const pageCache = await caches.open(PAGES);
  const assetCache = await caches.open(ASSETS);
  const assets = new Set<string>();
  let done = 0;
  const total = pages.length;
  for (const p of pages as string[]) {
    const res = await fetch(p, { cache: 'no-cache' });
    if (!res.ok) throw new Error(p);
    await pageCache.put(p, res.clone());
    const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
    doc.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"][href^="/"]').forEach((l) => assets.add(l.getAttribute('href')!));
    doc.querySelectorAll<HTMLScriptElement>('script[src^="/"]').forEach((s) => assets.add(s.getAttribute('src')!));
    doc.querySelectorAll<HTMLLinkElement>('link[rel="preload"][href^="/"]').forEach((l) => assets.add(l.getAttribute('href')!));
    doc.querySelectorAll('style').forEach((s) => fontUrls(s.textContent || '').forEach((u) => assets.add(u)));
    doc.querySelectorAll('img').forEach((img) => {
      const u = (img.getAttribute('srcset') && pickFromSrcset(img.getAttribute('srcset')!)) || img.getAttribute('src');
      if (u && u.startsWith('/')) assets.add(u);
    });
    onProgress(++done, total + 1);
  }
  // self-hosted fonts are referenced from the stylesheets
  for (const css of [...assets].filter((a) => a.endsWith('.css'))) {
    try { fontUrls(await (await fetch(css)).text()).forEach((u) => assets.add(u)); } catch {}
  }
  const list = [...assets];
  for (const a of list) {
    if (await assetCache.match(a)) continue;
    try {
      const r = await fetch(a);
      if (r.ok) await assetCache.put(a, r);
    } catch {}
  }
  onProgress(total + 1, total + 1);
}

export function initOfflineButtons() {
  const boxes = document.querySelectorAll<HTMLElement>('[data-offline]');
  if (!boxes.length) return;
  boxes.forEach((box) => {
    const btn = box.querySelector<HTMLButtonElement>('button');
    const status = box.querySelector<HTMLElement>('[data-offline-status]');
    if (!btn || !status) return;
    // messages come from the page, in its language; English is the fallback
    let m: Record<string, string> = {};
    try { m = JSON.parse(box.dataset.msgs || '{}'); } catch {}
    const msg = (k: string, en: string) => m[k] || en;
    const listUrl = box.dataset.offlineList || '/offline.json';
    // each language is saved separately
    const flag = box.dataset.offlineLang && box.dataset.offlineLang !== 'en' ? `${FLAG}-${box.dataset.offlineLang}` : FLAG;
    if (!supported) {
      btn.disabled = true;
      status.textContent = msg('unsupported', 'This browser can’t save pages for offline use.');
      return;
    }
    let saved = false;
    try { saved = localStorage.getItem(flag) === '1'; } catch {}
    if (saved) {
      status.textContent = msg('saved', 'Saved on this device. Tap again to refresh it.');
      box.classList.add('is-saved');
    }
    btn.addEventListener('click', async () => {
      btn.disabled = true;
      box.classList.remove('is-saved');
      try {
        await navigator.serviceWorker.register('/sw.js');
      } catch {
        status.textContent = msg('blocked', 'This browser won’t let websites work offline (private mode can block it).');
        btn.disabled = false;
        return;
      }
      try {
        await saveAll(listUrl, (d, t) => (status.textContent = msg('saving', 'Saving… {p}%').replace('{p}', String(Math.round((d / t) * 100)))));
        try { localStorage.setItem(flag, '1'); } catch {}
        status.textContent = msg('done', 'Saved. The whole guide now works without a signal.');
        box.classList.add('is-saved');
      } catch {
        status.textContent = msg('fail', 'Couldn’t finish saving. Check your connection and try again.');
      } finally {
        btn.disabled = false;
      }
    });
  });
}
