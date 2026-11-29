const CACHE_NAME = 'times-up-v14';
const CORE = ['./', './index.html', './manifest.json'];
const OPTIONAL = ['./apple-touch-icon.png', './icon-192.png', './icon-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      cache.addAll(CORE).then(() =>
        Promise.allSettled(OPTIONAL.map((url) => cache.add(url)))
      )
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Cache primero (arranque instantaneo y sin conexion) y se actualiza en segundo plano.
// Tambien guarda las tipografias de Google Fonts para que el reloj se vea igual offline.
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  const isFont = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (!sameOrigin && !isFont) return;

  event.respondWith(
    caches.open(CACHE_NAME).then((cache) =>
      cache.match(req, { ignoreSearch: sameOrigin }).then((cached) => {
        const network = fetch(req)
          .then((res) => {
    const CACHE_VERSION = 'v18';
const APP_SCOPE = self.registration.scope;
const CACHE_PREFIX = 'times-up:' + encodeURIComponent(APP_SCOPE) + ':';
const CACHE_NAME = CACHE_PREFIX + CACHE_VERSION;
const FONT_CACHE_NAME = CACHE_PREFIX + 'fonts-v1';
const INDEX_URL = new URL('./index.html', APP_SCOPE).href;
const SCOPE_PATH = new URL(APP_SCOPE).pathname;
const INDEX_PATH = new URL(INDEX_URL).pathname;
const CORE = ['./', './index.html', './manifest.json'];
const OPTIONAL = ['./apple-touch-icon.png', './icon-192.png', './icon-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil((async function() {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(CORE.map((path) => new Request(new URL(path, APP_SCOPE).href, { cache: 'reload' })));
    await Promise.all(OPTIONAL.map((path) =>
      cache.add(new Request(new URL(path, APP_SCOPE).href, { cache: 'reload' })).catch(function() {})
    ));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async function() {
    const names = await caches.keys();
    await Promise.all(names.filter((name) =>
      name.indexOf(CACHE_PREFIX) === 0 && name !== CACHE_NAME && name !== FONT_CACHE_NAME
    ).map((name) => caches.delete(name)));
    // Las caches antiguas sin ambito pueden estar compartidas con otra instalacion.
    // Se conservan: nunca se borran caches de otras apps del mismo dominio.
    await self.clients.claim();
  })());
});

function unavailableResponse() {
  return new Response('No hay conexion y este recurso todavia no esta disponible sin conexion.', {
    status: 503,
    headers: { 'Content-Type': 'text/plain; charset=UTF-8' }
  });
}

// HTML actualizado al abrir. Si la red tarda, la copia local arranca en 1,5 s.
// No se recarga automaticamente una cuenta atras que ya esta funcionando.
function documentResponse(network, cached) {
  if (!cached) return network.then((response) => response || unavailableResponse());
  return new Promise((resolve) => {
    let settled = false;
    const timeout = setTimeout(function() { finish(cached); }, 1500);
    function finish(response) {
      if (settled) return;
      settled = true;
      clearTimeout(timeout);
      resolve(response);
    }
    network.then((response) => finish(response && response.ok ? response : cached));
  });
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  const inScope = sameOrigin && url.pathname.indexOf(SCOPE_PATH) === 0;
  const isFont = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if ((!inScope && !isFont) || req.headers.has('range')) return;

  const isDocument = inScope && (req.mode === 'navigate' || req.destination === 'document') &&
    (url.pathname === SCOPE_PATH || url.pathname === INDEX_PATH);
  const key = isDocument ? INDEX_URL : req;
  const cachePromise = caches.open(isFont ? FONT_CACHE_NAME : CACHE_NAME).catch(() => null);
  const cachedPromise = cachePromise.then((cache) => cache ? cache.match(key) : null).catch(() => null);
  const network = fetch(req, isDocument ? { cache: 'no-cache' } : undefined).catch(() => null);

  // El navegador mantiene vivo el worker hasta terminar la escritura en segundo plano.
  // Un fallo de almacenamiento no impide usar la respuesta de red.
  event.waitUntil(network.then((response) => {
    if (!response || (!response.ok && response.type !== 'opaque') || response.status === 206) return;
    const copy = response.clone();
    return cachePromise.then((cache) => cache ? cache.put(key, copy) : null);
  }).catch(function() {}));

  event.respondWith(cachedPromise.then((cached) => {
    if (isDocument) return documentResponse(network, cached);
    return cached || network.then((response) => response || unavailableResponse());
  }));
});
        if (res && (res.ok || res.type === 'opaque')) {
              cache.put(req, res.clone());
            }
            return res;
          })
          .catch(() => cached);
        return cached || network;
      })
    )
  );
});
