const CACHE_NAME = "lumiskin-cache-v1";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll([
        "/",
        "/index.html"
      ]);
    })
  );
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);

  // 🚨 IMPORTANT: skip API + backend requests
  if (
    url.port === "8000" ||               // backend port
    url.pathname.startsWith("/api")      // API routes
  ) {
    return; // let browser handle normally
  }

  // ✅ handle only frontend assets
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});