/* NoTTeam v3.0 — Static PWA, network-first navigation, offline fallback. */
const CACHE = 'notteam-v3-shell-20261231-ops';
const ROOT = new URL('./', self.location.href).href;
const ASSETS = ['./', './index.html', './config.js', './manifest.json', './icon-192.png', './icon-512.png', './icon-maskable.png', './privacy.html', './terms.html', './support.html', './ops-client.js'].map(p => new URL(p, ROOT).href);
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('notteam-v') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || !event.request.url.startsWith(ROOT)) return;
  // Cache only the public app shell. Never cache OAuth callback query strings or tokens.
  const url=new URL(event.request.url);
  if(url.search||url.hash)return;
  if(!ASSETS.includes(url.href)&&event.request.mode!=='navigate')return;
  if (event.request.mode === 'navigate' || event.request.url === new URL('./config.js', ROOT).href) {
    event.respondWith(fetch(event.request).then(response => {
      if (response.ok && ASSETS.includes(event.request.url)) { const copy = response.clone(); event.waitUntil(caches.open(CACHE).then(cache => cache.put(event.request, copy))); }
      return response;
    }).catch(async () => (await caches.match(event.request)) || (event.request.mode === 'navigate' ? await caches.match(new URL('./index.html', ROOT).href) : null) || Response.error()));
    return;
  }
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    if (response.ok && ASSETS.includes(event.request.url)) {const copy = response.clone(); event.waitUntil(caches.open(CACHE).then(cache => cache.put(event.request, copy)));}
    return response;
  })));
});
