const CACHE = "um-click-por-dia-v1";
const ASSETS = ["./", "./index.html", "./manifest.json", "./icon.svg", "./icon-192.png", "./icon-512.png"];
const OPTIONAL = ["https://cdn.jsdelivr.net/npm/heic2any@0.0.4/dist/heic2any.min.js"];
self.addEventListener("install", event => event.waitUntil((async()=>{
  const cache = await caches.open(CACHE);
  await cache.addAll(ASSETS);
  for (const url of OPTIONAL) { try { await cache.add(url); } catch (error) { /* será carregado quando houver conexão */ } }
  await self.skipWaiting();
})()));
self.addEventListener("activate", event => event.waitUntil((async()=>{
  const keys = await caches.keys();
  await Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)));
  await self.clients.claim();
})()));
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    if (response && response.ok) { const copy = response.clone(); caches.open(CACHE).then(cache => cache.put(event.request, copy)); }
    return response;
  }).catch(() => caches.match("./index.html"))));
});
