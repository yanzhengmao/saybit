const CACHE_NAME = "one-sentence-english-v7";
const ASSETS = [
  "./",
  "./index.html",
  "./privacy.html",
  "./styles.css?v=7",
  "./manifest.webmanifest",
  "./src/app.js?v=7",
  "./src/phrases.js",
  "./assets/icon.svg",
  "./assets/apple-touch-icon.svg",
  "./assets/wallpaper-bg.png",
  "./assets/wallpaper-rainy-window.jpg",
  "./assets/wallpaper-laptop-focus.jpg",
  "./assets/wallpaper-office-light.jpg",
  "./assets/wallpaper-city-geometry.jpg",
  "./assets/wallpaper-home-calm.jpg",
];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener("activate", (event) => {
  self.clients.claim();
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))),
      ),
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request)));
});
