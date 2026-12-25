/* Dapple's offline helper.
   Pages: always the newest from the site when there's a signal, so updates arrive straight away. If the site takes longer
   than 2.5 seconds, or there's no signal, the copy on the phone opens instead.
   Fonts, icons, paintings and the connection library never change under the same name, so they come from the phone first.
   Change FILES only when one of those files changes without changing its name. */
const PAGES = 'dapple-pages-1', FILES = 'dapple-files-3';
const GAMES = ['', 'hue/', 'paddle/', 'glass/', 'angle/', 'ispy/', 'murdoku/', 'delve/', 'cat/', 'pieces/', 'myth/'];
const EXTRAS = ['fonts/fonts.css', 'fonts/bricolage-grotesque.woff2', 'fonts/dm-sans.woff2', 'fonts/gaegu-700.woff2', 'fonts/gaegu.woff2', 'fonts/patrick-hand.woff2',
  'fonts/im-fell-english.woff2', 'fonts/im-fell-english-italic.woff2', 'fonts/special-elite.woff2', 'fonts/commissioner.woff2', 'fonts/jersey-15.woff2', 'fonts/jersey-10.woff2', 'manifest.webmanifest', 'icon.svg', 'icon-192.png'];
const home = new URL('./', self.location).href;

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const [pages, files] = await Promise.all([caches.open(PAGES), caches.open(FILES)]);
    // one missing file must not stop the rest
    await Promise.all([...GAMES.map(g => save(pages, home + g)), ...EXTRAS.map(f => save(files, home + f))]);
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('dapple-') && k !== PAGES && k !== FILES) await caches.delete(k);
    await self.clients.claim();
  })());
});
async function save(cache, url) {
  try { const r = await fetch(url, { cache: 'no-cache' }); if (r.ok) await cache.put(url, r); } catch (e) { }
}

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  // leave alone: anything that isn't ours, the room connections, and the games' own "is there a newer version?" check
  if (req.method !== 'GET' || !url.href.startsWith(home) || url.searchParams.has('check')) return;
  if (req.mode === 'navigate') e.respondWith(page(e, url));
  else if (/\.(woff2|css|js|png|svg|webp|webmanifest)$/.test(url.pathname) && !url.pathname.endsWith('/sw.js')) e.respondWith(file(req, url));
});

async function page(e, url) {
  const key = url.origin + url.pathname.replace(/index\.html$/, ''); // one copy per game, whatever is after the "?"
  const cache = await caches.open(PAGES);
  // redirect: 'manual' lets the browser follow "/hue" to "/hue/" itself
  const fresh = fetch(url.href, { cache: 'no-cache', redirect: 'manual' }).then(async r => { if (r.ok) await cache.put(key, r.clone()); return r; });
  e.waitUntil(fresh.catch(() => { }));
  const kept = await cache.match(key);
  if (!kept) return fresh;
  const slow = new Promise(done => setTimeout(done, 2500));
  const r = await Promise.race([fresh.catch(() => null), slow]);
  return r && r.status < 500 ? r : kept;
}
async function file(req, url) {
  const cache = await caches.open(FILES), key = url.origin + url.pathname;
  const kept = await cache.match(key);
  if (kept) return kept;
  const r = await fetch(req);
  if (r.ok) await cache.put(key, r.clone());
  return r;
}
