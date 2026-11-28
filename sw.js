const V = "fabiolabook-v5";
const FILES = ["./", "index.html", "css/app.css", "js/app.js", "js/calc.js", "js/calc2.js", "js/ecg.js",
  "data/drugs.js", "data/conditions.js", "data/questions.js", "data/refs.js", "data/drugs2.js", "data/conditions2.js", "data/questions2.js",
  "manifest.webmanifest", "icon.svg", "icon-192.png", "icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(V).then(c => Promise.all(FILES.map(f => fetch(f, { cache: "reload" }).then(r => r.ok && c.put(f, r)).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Com internet, busca a versão mais nova e guarda uma cópia; sem internet, usa a cópia guardada.
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(caches.open(V).then(c =>
    fetch(e.request, { cache: "no-cache" }).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; })
      .catch(() => c.match(e.request, { ignoreSearch: true }).then(hit => hit || c.match("index.html")))
  ));
});
