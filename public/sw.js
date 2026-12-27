// Sri Lanka in Detail: offline support.
// Pages: network first, falling back to the saved copy. Hashed assets and fonts: cache first.
const PAGES = 'lc-pages-v2';
const ASSETS = 'lc-assets-v2';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) =>
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('lc-') && k !== PAGES && k !== ASSETS).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  )
);

const pageKey = (url) => {
  let p = url.pathname;
  if (!p.endsWith('/') && !p.split('/').pop().includes('.')) p += '/';
  return p;
};

async function putInCache(name, key, res) {
  try { const c = await caches.open(name); await c.put(key, res); } catch (e) {}
}

// When offline, an image may have been saved at a different size: use any saved sibling.
async function siblingImage(url) {
  const file = url.pathname.split('/').pop() || '';
  const cut = file.lastIndexOf('_');
  if (cut < 1) return Response.error();
  const prefix = '/_astro/' + file.slice(0, cut + 1);
  const c = await caches.open(ASSETS);
  for (const k of await c.keys()) {
    if (new URL(k.url).pathname.startsWith(prefix)) return c.match(k);
  }
  return Response.error();
}

const offlinePage = (si) =>
  new Response(
    si
      ? '<!doctype html><html lang="si"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>නොබැඳි · Sri Lanka in Detail</title><body style="font-family:\'Noto Serif Sinhala\',\'Iskoola Pota\',serif;background:#f3ecdf;color:#1d1814;padding:40px 20px;max-width:34rem;margin:auto;line-height:1.8"><h1 style="font-weight:400">ඔබ දැන් නොබැඳිව සිටී.</h1><p>මෙම පිටුව මෙම උපාංගයේ සුරැකී නැත. ඔබ කලින් විවෘත කළ පිටු, නැතිනම් “නොබැඳි භාවිතයට සුරකින්න” මඟින් සුරැකූ පිටු තවමත් ක්‍රියා කරයි.</p><p><a href="/si/">මුල් පිටුවට ආපසු</a></p></body></html>'
      : '<!doctype html><html lang="en-GB"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Offline · Sri Lanka in Detail</title><body style="font-family:Georgia,serif;background:#f3ecdf;color:#1d1814;padding:40px 20px;max-width:34rem;margin:auto"><h1 style="font-weight:400">You’re offline.</h1><p>This page wasn’t saved on this device. Pages you have opened before, or saved with “Save for offline”, still work.</p><p><a href="/">Back to the home page</a></p></body></html>',
    { headers: { 'content-type': 'text/html; charset=utf-8' } }
  );

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.origin === self.location.origin) {
    if (req.mode === 'navigate') {
      const key = pageKey(url);
      event.respondWith(
        fetch(req)
          .then((res) => {
            if (res.ok) putInCache(PAGES, key, res.clone());
            return res;
          })
          .catch(async () => (await caches.match(key)) || offlinePage(/^\/si(\/|$)/.test(key)))
      );
      return;
    }
    if (url.pathname.startsWith('/_astro/')) {
      event.respondWith(
        caches.match(req).then(
          (hit) =>
            hit ||
            fetch(req)
              .then((res) => {
                if (res.ok) putInCache(ASSETS, req, res.clone());
                return res;
              })
              .catch(() => siblingImage(url))
        )
      );
    }
    return;
  }

  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(
      caches.match(req).then(
        (hit) =>
          hit ||
          fetch(req).then((res) => {
            putInCache(ASSETS, req, res.clone());
            return res;
          })
      )
    );
  }
});
