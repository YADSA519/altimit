/* THE O|F · service worker: permite instalar la web como app (acceso directo, pantalla completa).
   Siempre busca primero en la red, así nadie tiene que "actualizar": guarda una copia solo para cuando no hay señal. */
const C = 'theof-v1';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => { if (res.ok && (r.mode === 'navigate' || /\.(js|css|html)$/.test(new URL(r.url).pathname))) { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)); } return res; })
    .catch(() => caches.match(r).then(m => m || (r.mode === 'navigate' ? caches.match('/') : undefined))));
});
