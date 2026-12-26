const CACHE = "um-click-por-dia-v2";
const CACHE_PREFIX = "um-click-por-dia-";
const ASSETS = ["./", "./index.html", "./manifest.json", "./icon.svg", "./icon-192.png", "./icon-512.png"];
const OPTIONAL = ["https://cdn.jsdelivr.net/npm/heic2any@0.0.4/dist/heic2any.min.js"];

self.addEventListener("install", event => event.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await cache.addAll(ASSETS);
  for (const url of OPTIONAL) {
    try { await cache.add(url); }
    catch (error) { /* O conversor será carregado quando houver conexão. */ }
  }
  await self.skipWaiting();
})()));

self.addEventListener("activate", event => event.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(
    keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE)
      .map(key => caches.delete(key))
  );
  await self.clients.claim();
})()));

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  const requestUrl = new URL(request.url);

  // Mantém disponível o conversor HEIC em cache, sem interferir em outros
  // domínios ou devolver index.html no lugar de um script externo.
  if (requestUrl.origin !== self.location.origin) {
    if (requestUrl.hostname === "cdn.jsdelivr.net" && requestUrl.pathname.includes("heic2any")) {
      event.respondWith(caches.match(request).then(cached => cached || fetch(request)));
    }
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;

    try {
      const response = await fetch(request);
      if (response && response.ok) {
        const copy = response.clone();
        caches.open(CACHE).then(cache => cache.put(request, copy));
      }
      return response;
    } catch (error) {
      if (request.mode === "navigate") {
        const fallback = await caches.match("./index.html");
        if (fallback) return fallback;
      }
      throw error;
    }
  })());
});
