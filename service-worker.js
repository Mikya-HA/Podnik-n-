const CACHE_NAME = "podnikani-pwa-v2.1.14";
const APP_FILES = ["/", "/index.html", "/manifest.webmanifest", "/icon-192.svg", "/icon-512.svg"];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_FILES.map(url => new Request(url, {cache:"reload"})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("podnikani-pwa-") && k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET" || new URL(event.request.url).origin !== self.location.origin) return;
  if(new URL(event.request.url).searchParams.has("check")) { event.respondWith(fetch(event.request,{cache:"no-store"})); return; }
  event.respondWith(fetch(event.request, {cache:"no-cache"}).then(async response => {
    if (response.ok) { try { const cache = await caches.open(CACHE_NAME); await cache.put(event.request.mode === "navigate" ? "/index.html" : event.request, response.clone()); } catch(e) {} }
    return response;
  }).catch(async () => {
    const cache = await caches.open(CACHE_NAME);
    return (await cache.match(event.request)) || (event.request.mode === "navigate" ? await cache.match("/index.html") : null) || Response.error();
  }));
});
