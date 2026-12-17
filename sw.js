// Offline support: the app shell is cached so the app opens with no signal.
// Bump VERSION when the list of shell files changes.
const VERSION = "tl-v3";
const SHELL = ["./", "index.html", "config.js", "vendor/supabase-2.120.0.js", "manifest.webmanifest", "icons/icon-192.png", "icons/apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  // Never cache the database.
  if (url.hostname.endsWith("supabase.co")) return;
  // The app's own files: network first so updates arrive right away, cached copy when offline.
  if (url.origin === location.origin) {
    e.respondWith(fetch(e.request, {cache: "no-cache"}).then(r => {
      if (r.ok) { const c = r.clone(); caches.open(VERSION).then(x => x.put(e.request.mode === "navigate" ? "index.html" : e.request, c)); }
      return r;
    }).catch(() => caches.match(e.request.mode === "navigate" ? "index.html" : e.request, {ignoreSearch: true})));
    return;
  }
  // Fonts and other outside files: cache first.
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => {
    if (r.ok || r.type === "opaque") { const c = r.clone(); caches.open(VERSION).then(x => x.put(e.request, c)); }
    return r;
  })));
});
