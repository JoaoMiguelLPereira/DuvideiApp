/*
 * Service worker do Fokar.
 *
 * - Páginas: sempre da rede (o conteúdo depende de quem está logado, então
 *   nenhuma página é guardada). Sem internet, mostra /offline.
 * - Arquivos de /_next/static com hash no nome e /icons: não mudam, então
 *   ficam guardados e abrem na hora. Sem hash (o `next dev` usa nomes fixos
 *   como main-app.js) vão sempre à rede, senão o código ficaria velho.
 * - Todo o resto (APIs, server actions, POST) passa direto, sem cache.
 *
 * Ao mudar algo aqui, troque VERSION para descartar os caches antigos.
 */
const VERSION = "v2";
const STATIC_CACHE = `fokar-static-${VERSION}`;
const OFFLINE_CACHE = `fokar-offline-${VERSION}`;
const OFFLINE_URL = "/offline";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(OFFLINE_CACHE)
      .then((cache) => cache.add(new Request(OFFLINE_URL, { cache: "reload" })))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith("fokar-") && !key.endsWith(VERSION))
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

/** Nome com um trecho hexadecimal longo: o conteúdo nunca muda naquele endereço. */
const HASHED_NAME = /[0-9a-f]{8,}[^/]*$/i;

function isStaticAsset(url) {
  if (url.pathname.startsWith("/icons/")) return true;
  return url.pathname.startsWith("/_next/static/") && HASHED_NAME.test(url.pathname);
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).catch(async () => {
        const cached = await caches.match(OFFLINE_URL, { cacheName: OFFLINE_CACHE });
        return cached ?? Response.error();
      }),
    );
    return;
  }

  if (isStaticAsset(url)) {
    event.respondWith(
      caches.open(STATIC_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;
        const response = await fetch(request);
        if (response.ok) cache.put(request, response.clone());
        return response;
      }),
    );
  }
});
