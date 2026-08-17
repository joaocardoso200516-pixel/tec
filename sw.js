const CACHE = "fluxo-painel-v1";
const ARQUIVOS = [
  "./",
  "./manifest.json",
  "./icon-fluxo.svg",
  "./caixa-de-entrada.html"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(nomes => {
      return Promise.all(nomes.filter(n => n !== CACHE).map(n => caches.delete(n)));
    })
  );
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});