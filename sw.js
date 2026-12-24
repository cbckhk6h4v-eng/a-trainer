// Keeps the whole app on the device so that it opens without a connection.
const CACHE = "analyst-trainer-691f1f9293";
const FILES = ["./", "index.html", "style.css", "content.js", "labs.js", "sectors.js", "drills.js", "methods.js", "serial.js", "fun.js", "papers.js", "sources.js", "police.js", "cyber.js", "app.js", "bg-today.webp", "bg-program.webp", "bg-games.webp", "bg-labs.webp", "bg-words.webp", "bg-write.webp", "manifest.webmanifest", "cabin-400.woff2", "cabin-600.woff2", "cabin-700.woff2", "icon-192.png", "icon-512.png", "apple-touch-icon.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("analyst-trainer-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || u.pathname.includes("/remind/")) return; // calendar files come straight from the site
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request.mode === "navigate" ? "index.html" : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
