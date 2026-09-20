const CACHE_NAME = "saybit-static-v55";
const ASSETS = [
  "./",
  "./index.html",
  "./course-alignment.js?v=50",
  "./main.js?v=55",
  "./extra-courses.js?v=54",
  "./wallpaper-templates.js?v=50",
  "./personal-answers.js?v=50",
  "./personal-voice.js?v=53",
  "./style.css?v=55",
  "./personal-answers.css?v=50",
  "./personal-voice.css?v=53",
  "./manifest.json",
  "./sentences.json",
  "./assets/icon.svg",
  "./assets/apple-touch-icon.svg",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) =>
        Promise.all(
          names
            .filter((name) => name !== CACHE_NAME)
            .map((name) => caches.delete(name)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

async function networkFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  try {
    const response = await fetch(request, { cache: "no-store" });
    if (response.ok) await cache.put(request, response.clone());
    if (!response.ok) { const cached = await cache.match(request); if (cached) return cached; }
    return response;
  } catch (error) {
    const cached = await cache.match(request, { ignoreSearch: true });
    if (cached) return cached;
    if (request.mode === "navigate") return cache.match("./index.html");
    throw error;
  }
}

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin || url.pathname.startsWith("/api/")) return;
  event.respondWith(networkFirst(event.request));
});
