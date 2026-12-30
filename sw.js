// Network first; saved copy of your own files if offline. Map tiles are not cached.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open('crashes-v1').then(c => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match(e.request)));
});
