/* Service Worker: macht die App installierbar. Immer zuerst aus dem Netz laden,
   damit neue Quizze sofort ankommen; nur offline auf den Zwischenspeicher zurückgreifen. */
const CACHE = 'powi-quiz-v1';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: false }).then(r => r || caches.match('./'))));
});
