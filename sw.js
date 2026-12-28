// Keeps the whole app on the device so that it opens without a connection.
const CACHE = "analyst-trainer-196b8643cb";
const FILES = ["./", "index.html", "style.css", "boot.js", "content.js", "labs.js", "sectors.js", "drills.js", "methods.js", "serial.js", "fun.js", "papers.js", "sources.js", "police.js", "cyber.js", "more.js", "app.js", "bg-today.webp", "bg-program.webp", "bg-games.webp", "bg-labs.webp", "bg-words.webp", "bg-write.webp", "manifest.webmanifest", "cabin-400.woff2", "cabin-600.woff2", "cabin-700.woff2", "icon-192.png", "icon-512.png", "apple-touch-icon.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("analyst-trainer-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
const HOME = new URL("./", self.location).pathname;
// The police guide is large, so it is kept only after it has been opened once. Then it opens without a connection.
async function guide(req) {
  const c = await caches.open("highly-likely-guide");
  try { const r = await fetch(req.url, { cache: "no-cache" }); if (r.status === 200) await c.put(req.url, r.clone()); return r; } catch { return await c.match(req.url) || Response.error(); }
}
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || u.pathname.includes("/remind/")) return; // calendar files come straight from the site
  if (u.pathname.endsWith(".pdf")) { if (!e.request.headers.has("range")) e.respondWith(guide(e.request)); return; }
  // Only the app's own address gets the app. Any other page goes to the site.
  const home = u.pathname === HOME || u.pathname === HOME + "index.html";
  if (e.request.mode === "navigate" && !home) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(home ? "index.html" : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
