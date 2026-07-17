/* =========================================================
   Service Worker — Catatan Tumbuh Kembang Anak · Tumbuh Jenius Kids
   Naikkan VERSI setiap kali index.html diubah.
   ========================================================= */
const VERSI = 'v1.1.1';
const CACHE_INTI = 'tjk-tumbuh-inti-' + VERSI;
const CACHE_LUAR = 'tjk-tumbuh-luar-' + VERSI;

const INTI = [
  './', './index.html', './manifest.webmanifest',
  './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_INTI).then(c => c.addAll(INTI)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(k => Promise.all(
      k.filter(n => n.startsWith('tjk-tumbuh-') && n !== CACHE_INTI && n !== CACHE_LUAR)
       .map(n => caches.delete(n))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const seasal = new URL(req.url).origin === self.location.origin;

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(res => {
        const s = res.clone();
        caches.open(CACHE_INTI).then(c => c.put('./index.html', s));
        return res;
      }).catch(() => caches.match('./index.html').then(r => r || caches.match('./')))
    );
    return;
  }

  if (seasal) {
    e.respondWith(
      caches.match(req).then(hit => hit || fetch(req).then(res => {
        if (res && res.status === 200) {
          const s = res.clone();
          caches.open(CACHE_INTI).then(c => c.put(req, s));
        }
        return res;
      }).catch(() => hit))
    );
    return;
  }

  e.respondWith(
    caches.open(CACHE_LUAR).then(c => c.match(req).then(hit => {
      const segar = fetch(req).then(res => {
        if (res && (res.status === 200 || res.type === 'opaque')) c.put(req, res.clone());
        return res;
      }).catch(() => hit);
      return hit || segar;
    }))
  );
});

self.addEventListener('message', e => {
  if (e.data === 'lewati-antrean') self.skipWaiting();
});
