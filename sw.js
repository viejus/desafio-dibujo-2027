// Funciona sin conexión: guarda la página, el código, las fuentes y los íconos.
// La página y el código se piden primero a la red, así los cambios llegan solos. Van siempre juntos:
// nunca una página de una versión con código de otra.
const V = 'dibujo-2027-v3';
const CODIGO = ['./', 'estilos.css', ...['main', 'base', 'ideas', 'estado', 'tapas', 'racha', 'cuaderno', 'visor', 'foto',
  'tablero', 'lamina', 'galeria', 'copia', 'ajustes', 'pila', 'logros', 'inicio', 'timer', 'cuenta', 'rutas'].map(n => `js/${n}.js`)];
const BASE = ['manifest.webmanifest', 'icono-180.png', 'icono-192.png', 'icono-512.png',
  'fonts/gabarito-latin-wght-normal.woff2', 'fonts/gabarito-latin-ext-wght-normal.woff2',
  'fonts/gloock-latin-400-normal.woff2', 'fonts/gloock-latin-ext-400-normal.woff2'];

// baja todo el código y recién cuando está entero reemplaza lo guardado
const trae = async () => {
  const xs = await Promise.all(CODIGO.map(u => fetch(u, { cache: 'no-cache' })));
  if (!xs.every(x => x.ok)) throw new Error('incompleto');
  const c = await caches.open(V);
  // no-store: si no, el navegador reusa de memoria el código anterior con la página nueva
  await Promise.all(xs.map(async (x, i) => c.put(CODIGO[i], new Response(await x.blob(),
    { headers: { 'Content-Type': x.headers.get('Content-Type'), 'Cache-Control': 'no-store' } }))));
};

self.addEventListener('install', e => e.waitUntil(
  caches.open(V).then(c => c.addAll(BASE)).then(trae).then(() => self.skipWaiting())));

self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('dibujo-2027-') && k !== V).map(k => caches.delete(k))))
    .then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  // los recordatorios (.ics) van directo a la red
  if (r.url.split(/[?#]/)[0].endsWith('.ics')) return;
  if (r.mode === 'navigate') {
    const red = trae();
    e.waitUntil(red.catch(() => {}));
    e.respondWith((async () => {
      // con mala señal, a los 3 segundos abre la versión guardada
      const espera = new Promise((_, no) => setTimeout(no, 3000));
      try { await Promise.race([red, espera]); } catch (_) {}
      const c = await caches.open(V);
      return (await c.match('./')) || fetch(r);
    })());
    return;
  }
  e.respondWith(caches.match(r).then(x => x || fetch(r)));
});
