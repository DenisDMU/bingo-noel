// Met l'app en cache pour qu'elle marche hors ligne.
// Change VERSION à chaque mise à jour du site pour forcer le rafraîchissement.
const VERSION = "bingo-noel-v5";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/maskable-512.png",
  "./icons/apple-touch-icon.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Réponse immédiate depuis le cache, puis mise à jour en arrière-plan.
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  // La page : toujours la version en ligne si possible (mises à jour immédiates), le cache hors ligne.
  if (req.mode === "navigate") {
    e.respondWith(
      caches.open(VERSION).then((cache) =>
        fetch(req)
          .then((res) => { if (res.ok) cache.put("./index.html", res.clone()); return res; })
          .catch(async () => (await cache.match("./index.html")) || cache.match("./"))
      )
    );
    return;
  }
  // Le reste (icônes, manifest) : cache d'abord, mis à jour en arrière-plan.
  e.respondWith(
    caches.open(VERSION).then(async (cache) => {
      const cached = await cache.match(req, { ignoreSearch: true });
      const network = fetch(req)
        .then((res) => { if (res.ok) cache.put(req, res.clone()); return res; })
        .catch(() => cached);
      if (cached) { e.waitUntil(network.catch(() => {})); return cached; }
      return network;
    })
  );
});
