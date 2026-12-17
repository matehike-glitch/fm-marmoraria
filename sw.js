const CACHE_NAME = "fm-marmoraria-v1";
const APP_SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./assets/escada.jpg", "./assets/banheiro.jpg", "./assets/cozinha-pia.jpg", "./assets/hero-cozinha.jpg", "./assets/lavatorio.jpg", "./assets/logo.jpg", "./assets/chapas.jpg", "./assets/pedras/preto-via-lactea.jpg", "./assets/pedras/branco-polar.jpg", "./assets/pedras/preto-sao-gabriel.jpg", "./assets/pedras/branco-prime.jpg", "./assets/pedras/revolution.jpg", "./assets/pedras/carrara.jpg", "./assets/pedras/cinza-corumba.jpg", "./assets/pedras/marrom-emperador.jpg", "./assets/pedras/fusion.jpg", "./assets/pedras/branco-cachoeiro.jpg", "./assets/pedras/mont-blanc.jpg", "./assets/pedras/travertino-navona.jpg", "./assets/pedras/nero-michelangelo.jpg", "./assets/pedras/ocre-itabira.jpg", "./assets/pedras/verde-ubatuba.jpg", "./assets/pedras/cinza-andorinha.jpg", "./assets/pedras/verde-alpi.jpg", "./assets/pedras/taj-mahal.jpg", "./assets/pedras/santa-cecilia.jpg", "./assets/pedras/verde-labrador.jpg", "./assets/pedras/cristallo.jpg", "./assets/pedras/marrakech.jpg", "./assets/pedras/verde-perola.jpg", "./assets/pedras/azul-bahia.jpg", "./assets/pedras/vermelho-balmoral.jpg", "./assets/pedras/branco-dallas.jpg", "./assets/pedras/preto-indiano.jpg", "./assets/pedras/branco-pitaya.jpg", "./assets/pedras/amarelo-ornamental.jpg", "./assets/pedras/calacatta.jpg", "./assets/pedras/cappadocia.jpg", "./assets/pedras/crystal-panda.jpg", "./assets/pedras/travertino-romano.jpg", "./assets/pedras/crema-marfil.jpg", "./assets/pedras/branco-itauna.jpg", "./assets/pedras/amarelo-ouro-brasil.jpg", "./assets/pedras/branco-ceara.jpg", "./assets/pedras/branco-estelar.jpg"];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(caches.match(req).then(cached => cached || fetch(req).then(res => {
    if (res && res.ok) {
      const copy = res.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(req, copy));
    }
    return res;
  }).catch(() => caches.match("./index.html"))));
});
