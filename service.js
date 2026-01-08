self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open("nanda-linktree-v1").then((cache) => {
      return cache.addAll([
        "./",
        "./index.html",
        "./assets/bg.jpg",
        "./assets/fotonnda.jpg"
      ]);
    })
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
