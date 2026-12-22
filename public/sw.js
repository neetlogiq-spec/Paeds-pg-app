// Keeps the app on the device so it opens without a signal. After each build,
// scripts/build-offline.mjs fills in the version and the list of app files.
// Case text is saved by the app itself (src/lib/library.tsx).
const VERSION = "__VERSION__";
const FILES = [/*__FILES__*/];
const APP = `paedspg-app-${VERSION}`;
const IMAGES = "paedspg-images";
const at = (path) => new URL(path, self.registration.scope).href;

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches
      .open(APP)
      .then((c) => c.addAll(FILES.map((f) => new Request(at(f), { cache: "no-cache" }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("paedspg-app-") && k !== APP).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

async function cacheFirst(request, name) {
  const cache = await caches.open(name);
  const hit = await cache.match(request, { ignoreSearch: true });
  if (hit) return hit;
  const fresh = await fetch(request);
  if (fresh.ok && fresh.status === 200) cache.put(request, fresh.clone());
  return fresh;
}

// Pages: the network first, so a new release shows at once, but a slow ward
// connection falls back to the saved page after 3 seconds.
async function networkFirst(request) {
  const saved = await caches.match(request, { ignoreSearch: true });
  const network = fetch(request);
  if (!saved) return network;
  network.catch(() => {});
  const slow = new Promise((resolve) => setTimeout(() => resolve(saved), 3000));
  return Promise.race([network.catch(() => saved), slow]);
}

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || !url.href.startsWith(self.registration.scope)) return;
  if (url.pathname.includes("/_next/static/")) e.respondWith(cacheFirst(e.request, APP));
  else if (url.pathname.includes("/images/")) e.respondWith(cacheFirst(e.request, IMAGES));
  else e.respondWith(networkFirst(e.request));
});
