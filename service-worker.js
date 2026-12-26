const CACHE_NAME = "prestacao-contas-v14";
const APP_FILES = [
  "./",
  "./index.html",
  "./config.js",
  "./manifest.webmanifest",
  "./icon.svg"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys
      .filter(key => key !== CACHE_NAME)
      .map(key => caches.delete(key))))
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.method === "POST" && url.pathname.endsWith("/share-target")) {
    event.respondWith((async () => {
      const form = await request.formData();
      const file = form.get("receipt");
      if (file && typeof file.arrayBuffer === "function") {
        const db = await new Promise((resolve, reject) => {
          const open = indexedDB.open("prestacao-contas-share", 1);
          open.onupgradeneeded = () => open.result.createObjectStore("incoming", {keyPath: "id"});
          open.onsuccess = () => resolve(open.result);
          open.onerror = () => reject(open.error);
        });
        await new Promise((resolve, reject) => {
          const tx = db.transaction("incoming", "readwrite");
          tx.objectStore("incoming").put({
            id: "latest",
            name: file.name || form.get("title") || "comprovante",
            type: file.type || "application/octet-stream",
            blob: file
          });
          tx.oncomplete = resolve;
          tx.onerror = () => reject(tx.error);
        });
        db.close();
      }
      return Response.redirect(new URL("./?shared=1", self.registration.scope), 303);
    })());
    return;
  }
  if (request.method !== "GET") return;
  event.respondWith(
    caches.match(request).then(cached => cached || fetch(request).then(response => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
      }
      return response;
    }))
  );
});
