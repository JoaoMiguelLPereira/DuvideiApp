/*
 * Service worker do Fokar.
 *
 * - Páginas: sempre da rede primeiro. As das aulas (/aulas/...) que abrem
 *   com sucesso ficam guardadas em PAGES_CACHE para estudar sem internet
 *   (o botão "Baixar para estudar offline" guarda a matéria inteira). Sem
 *   internet, abre a cópia guardada; se não houver, mostra /offline.
 *   O cache de páginas não leva a versão no nome (atualizar o service worker
 *   não apaga o que a pessoa baixou) e é apagado ao sair da conta.
 * - Arquivos de /_next/static com hash no nome e /icons: não mudam, então
 *   ficam guardados e abrem na hora. Sem hash (o `next dev` usa nomes fixos
 *   como main-app.js) vão sempre à rede, senão o código ficaria velho.
 * - Todo o resto (APIs, server actions, POST) passa direto, sem cache.
 *
 * Ao mudar algo aqui, troque VERSION para descartar os caches antigos.
 */
const VERSION = "v4";
const STATIC_CACHE = `fokar-static-${VERSION}`;
const OFFLINE_CACHE = `fokar-offline-${VERSION}`;
const OFFLINE_URL = "/offline";
const OFFLINE_FOCA = "/foca/dormindo.webp";
// o mesmo nome de src/lib/offline-pages.ts
const PAGES_CACHE = "fokar-pages";
const MAX_PAGES = 400;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(OFFLINE_CACHE)
      .then((cache) => cache.add(new Request(OFFLINE_URL, { cache: "reload" })))
      // a foca dormindo da página "sem internet"
      .then(() => caches.open(STATIC_CACHE))
      .then((cache) => cache.add(new Request(OFFLINE_FOCA, { cache: "reload" })))
      .catch(() => undefined)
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
            .filter(
              (key) =>
                key.startsWith("fokar-") && key !== PAGES_CACHE && !key.endsWith(VERSION),
            )
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

/** Só as páginas de estudo (aulas, provas, listas, véspera) vão para o cache. */
function isStudyPage(url) {
  return url.pathname.startsWith("/aulas/");
}

/** Mantém o cache de páginas num tamanho razoável: some com as mais antigas. */
async function trimPages(cache) {
  const keys = await cache.keys();
  const extra = keys.length - MAX_PAGES;
  for (let index = 0; index < extra; index++) await cache.delete(keys[index]);
}

async function navigate(request, url) {
  try {
    const response = await fetch(request);
    const type = response.headers.get("content-type") || "";
    if (
      isStudyPage(url) &&
      response.ok &&
      !response.redirected &&
      type.includes("text/html")
    ) {
      const copy = response.clone();
      copy
        .text()
        .then(async (html) => {
          // aviso de "muitos acessos" no lugar da aula: não guarda
          if (html.includes("data-rate-limited")) return;
          const cache = await caches.open(PAGES_CACHE);
          await cache.put(
            url.origin + url.pathname,
            new Response(html, { headers: { "Content-Type": type } }),
          );
          await trimPages(cache);
        })
        .catch(() => undefined);
    }
    return response;
  } catch {
    if (isStudyPage(url)) {
      const saved = await caches.match(url.origin + url.pathname, { cacheName: PAGES_CACHE });
      if (saved) return saved;
    }
    const cached = await caches.match(OFFLINE_URL, { cacheName: OFFLINE_CACHE });
    return cached || Response.error();
  }
}

/** Nome com um trecho hexadecimal longo: o conteúdo nunca muda naquele endereço. */
const HASHED_NAME = /[0-9a-f]{8,}[^/]*$/i;

function isStaticAsset(url) {
  // ícones e a foca: nomes fixos, trocados só junto com a VERSION
  if (url.pathname.startsWith("/icons/") || url.pathname.startsWith("/foca/")) return true;
  return url.pathname.startsWith("/_next/static/") && HASHED_NAME.test(url.pathname);
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(navigate(request, url));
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
