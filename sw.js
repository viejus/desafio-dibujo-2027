// Funciona sin conexión: guarda la página, las fuentes y los íconos.
// La página se pide primero a la red, así los cambios llegan solos.
const V = 'dibujo-2027-v2';
const BASE = ['./', 'manifest.webmanifest', 'icono-180.png', 'icono-192.png', 'icono-512.png',
  'fonts/gabarito-latin-wght-normal.woff2', 'fonts/gabarito-latin-ext-wght-normal.woff2',
  'fonts/gloock-latin-400-normal.woff2', 'fonts/gloock-latin-ext-400-normal.woff2'];

self.addEventListener('install', e => e.waitUntil(
  caches.open(V).then(c => c.addAll(BASE)).then(() => self.skipWaiting())));

self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('dibujo-2027-') && k !== V).map(k => caches.delete(k))))
    .then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  // los recordatorios (.ics) van directo a la red
  if (r.url.split(/[?#]/)[0].endsWith('.ics')) return;
  if (r.mode === 'navigate') {
    e.respondWith((async () => {
      const c = await caches.open(V);
      const red = fetch(r).then(x => { if (x.ok) c.put('./', x.clone()); return x; });
      red.catch(() => {});
      // con mala señal, a los 3 segundos abre la versión guardada
      const espera = new Promise(s => setTimeout(s, 3000));
      try { const x = await Promise.race([red, espera]); if (x) return x; } catch (_) {}
      return (await c.match('./')) || red;
    })());
    return;
  }
  e.respondWith(caches.match(r).then(x => x || fetch(r)));
});
