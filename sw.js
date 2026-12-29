/* VedhaOne launcher: no caching, the app always loads fresh from Google. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
/* Phone notifications: shown even when VedhaOne is closed. Only phones where the owner tapped Turn on get them. */
self.addEventListener('push', function (e) {
  var d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) {}
  var got = Date.now(); e.waitUntil(caches.open('vh-push').then(function (c) { return c.match('last').then(function (r) { return r ? r.json() : []; }).catch(function () { return []; }).then(function (L) { L = Array.isArray(L) ? L : []; L.unshift({ t: d.t || '', at: d.at || 0, got: got, p: d.p || '', x: d.x || 0 }); return c.put('last', new Response(JSON.stringify(L.slice(0, 5)))); }); }).catch(function () {}));
  /* VedhaOne is open: hand the change over, so the page shows it at once */
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (L) { var root = new URL('./', self.location).pathname; L.forEach(function (c) { if (new URL(c.url).pathname === root) c.postMessage({ t: 'vh-in', at: d.at || got, x: d.x || 0 }); }); }).catch(function () {}));
  e.waitUntil(self.registration.showNotification(d.t || 'VedhaOne', { body: d.b || 'Open VedhaOne to see it.', icon: 'icon-192.png', badge: 'badge-96.png', tag: d.g || undefined, renotify: !!d.g, timestamp: d.at || Date.now(), vibrate: [180, 90, 180], data: { p: d.p || '', i: String(((d.x || [])[0] || {}).i || ''), at: d.at || got } }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close(); var p = String((e.notification.data || {}).p || '').replace(/[^a-z]/g, '');
  var i = String((e.notification.data || {}).i || '').replace(/[^\w-]/g, ''), want = { p: p, i: i, at: Date.now() }, fresh = function () { return self.clients.openWindow('./?from=push' + (p ? '&go=' + p : '') + (i ? '&gi=' + i : '')); };
  /* the wish is also written down: a phone that is just waking up can miss the word, but it reads this note */
  e.waitUntil(caches.open('vh-push').then(function (c) { return c.put('open', new Response(JSON.stringify(want))); }).catch(function () {}));
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (L) {
    var root = new URL('./', self.location).pathname, c = L.filter(function (x) { return new URL(x.url).pathname === root; })[0];
    if (!c) return fresh(); c.postMessage({ t: 'vh-open', p: p, i: i, at: want.at }); return c.focus().catch(fresh);
  }));
});
