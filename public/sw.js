// White Giraffe service worker: offline use like a modern website.
// Pages you opened before work offline; any other page shows a friendly offline page.
const VERSION = "wg-pwa-v2";
const SHELL = ["/", "/index.html", "/offline.html", "/manifest.webmanifest", "/assets/logo.png",
  "/icons/icon-192.png", "/icons/icon-512.png", "/icons/apple-touch-icon.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// save a copy of a successful response under the request's URL
function put(req, res) {
  if (res && res.ok && res.type === "basic") {
    const key = typeof req === "string" ? req : req.url;
    const copy = res.clone(); // clone now, before the page reads the body
    caches.open(VERSION).then((c) => c.put(key, copy)).catch(() => {});
  }
  return res;
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/")) return;

  // pages: newest version when online; offline, the saved copy of that page or the offline page
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => put(req, res))
        .catch(() => caches.match(req).then((hit) => hit || caches.match("/offline.html")))
    );
    return;
  }

  // built files and photos never change: serve from cache first
  if (url.pathname.startsWith("/assets/")) {
    event.respondWith(
      caches.match(req).then((hit) => hit || fetch(req).then((res) => put(req, res)))
    );
    return;
  }

  // everything else: show the saved copy at once, refresh it in the background
  event.respondWith(
    caches.match(req).then((hit) => {
      const net = fetch(req).then((res) => put(req, res)).catch(() => hit);
      return hit || net;
    })
  );
});
