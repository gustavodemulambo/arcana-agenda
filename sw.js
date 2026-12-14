// Arcana Agenda · service worker simples: sempre busca a versão nova na internet.
// Só usa a cópia guardada se a pessoa estiver sem internet (nunca prende versão velha).
const CACHE = 'arcana-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then((resp) => { if (resp.ok) { const c = resp.clone(); caches.open(CACHE).then((k) => k.put(r, c)); } return resp; }).catch(() => caches.match(r, { ignoreSearch: true })));
});
