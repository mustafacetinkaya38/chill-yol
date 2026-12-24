// Oyun önbellekten hemen açılır (internet gerekmez), arkada yenisi indirilir ve bir sonraki açılışta gelir.
const AD = 'chill-yol', DOSYALAR = ['./', './manifest.webmanifest', './simge-192.png', './simge-512.png', './simge-180.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(AD).then((c) => c.addAll(DOSYALAR)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.search === '?yeni') return;
  const ana = e.request.mode === 'navigate', key = ana ? './' : e.request;
  e.respondWith(caches.open(AD).then(async (c) => {
    const eski = await c.match(key), yeni = fetch(ana ? './' : e.request, { cache: 'no-cache' }).then((r) => { if (r.ok) return c.put(key, r.clone()).then(() => r); return r; });
    if (eski) { e.waitUntil(yeni.catch(() => {})); return eski; } return yeni;
  }));
});
