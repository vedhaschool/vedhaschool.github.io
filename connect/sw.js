/* Vedha Connect install test: fresh copy first, saved copy if the internet is slow or off. */
const C = 'vc-test-5', F = ['./', 'sora.woff2', 'anek-ta.woff2', 'anek-la.woff2', 'lilita.woff2', 'school.jpg', 'icon-192.png', 'manifest.json'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(F))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('vc-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const q = e.request; if (q.method !== 'GET' || new URL(q.url).origin !== location.origin) return;
  if (q.mode !== 'navigate') { e.respondWith(caches.match(q).then(r => r || fetch(q).then(n => { if (n.status === 200 && /\/(s\/[a-z0-9]+\.mp3|v\/[\w-]+\.jpg)$/.test(q.url)) { const k = n.clone(); caches.open(C).then(c => c.put(q, k)); } return n; }))); return; }
  const net = fetch(q).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put('./', k)); } return r; });
  e.respondWith(Promise.race([net, new Promise(ok => setTimeout(ok, 1200))]).catch(() => 0).then(r => r || caches.match('./').then(k => k || net)));
});
