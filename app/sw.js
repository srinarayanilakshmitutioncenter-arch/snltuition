const CACHE = "snl-app-v8";
const ASSETS = [
  "/app/",
  "/app/index.html",
  "/app/app.js",
  "/app/manifest.json"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (!url.pathname.startsWith("/app/")) return;
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
