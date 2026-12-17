/**
 * Páginas guardadas para estudar sem internet. O service worker (public/sw.js)
 * guarda cada aula visitada neste cache; o botão "Baixar para estudar
 * offline" guarda a matéria inteira de uma vez. As páginas são do usuário
 * logado: saindo da conta (ou entrando outra pessoa no aparelho), tudo é apagado.
 */

/** O mesmo nome usado em public/sw.js. */
export const PAGES_CACHE = "fokar-pages";
const OWNER_KEY = "fokar-offline-owner";
const DOWNLOADED_KEY = "fokar-offline-courses";

export function offlineSupported(): boolean {
  return typeof window !== "undefined" && "caches" in window && "serviceWorker" in navigator;
}

export async function clearOfflinePages(): Promise<void> {
  if (typeof window === "undefined" || !("caches" in window)) return;
  try {
    await caches.delete(PAGES_CACHE);
    localStorage.removeItem(DOWNLOADED_KEY);
    localStorage.removeItem(OWNER_KEY);
  } catch {
    // sem acesso ao armazenamento: nada para limpar
  }
}

/** Apaga as páginas guardadas se elas forem de outra conta. */
export async function ensureOfflineOwner(userId: string): Promise<void> {
  try {
    const owner = localStorage.getItem(OWNER_KEY);
    if (owner && owner !== userId) await clearOfflinePages();
    localStorage.setItem(OWNER_KEY, userId);
  } catch {
    // modo privado sem localStorage: segue sem offline
  }
}

type Downloaded = Record<string, string>;

export function downloadedCourses(): Downloaded {
  try {
    return JSON.parse(localStorage.getItem(DOWNLOADED_KEY) ?? "{}") as Downloaded;
  } catch {
    return {};
  }
}

/**
 * Baixa e guarda as páginas da matéria. Devolve quantas deram certo; segue em
 * frente quando uma falha (a pessoa pode tentar de novo depois).
 */
export async function downloadPages(
  courseSlug: string,
  urls: string[],
  onProgress: (done: number, total: number) => void,
): Promise<number> {
  const cache = await caches.open(PAGES_CACHE);
  let ok = 0;
  let done = 0;
  const queue = [...urls];
  // JS e CSS que as páginas usam: buscando aqui, o service worker guarda
  const assets = new Set<string>();
  async function worker() {
    while (queue.length > 0) {
      const url = queue.shift();
      if (!url) break;
      try {
        const response = await fetch(url, { credentials: "include", cache: "no-store" });
        const type = response.headers.get("content-type") ?? "";
        if (response.ok && !response.redirected && type.includes("text/html")) {
          const html = await response.text();
          // aviso de "muitos acessos" no lugar da aula: não guarda
          if (!html.includes("data-rate-limited")) {
            for (const match of html.matchAll(/(?:src|href)="(\/_next\/static\/[^"]+)"/g)) {
              if (match[1]) assets.add(match[1]);
            }
            await cache.put(
              new URL(url, window.location.origin).toString(),
              new Response(html, { headers: { "Content-Type": type } }),
            );
            ok += 1;
          }
        }
      } catch {
        // offline no meio do download: conta como falha
      }
      done += 1;
      onProgress(done, urls.length);
      // as páginas de aula aceitam 120 acessos por minuto: matéria grande vai mais devagar
      if (urls.length > 80) await new Promise((resolve) => setTimeout(resolve, 1500));
    }
  }
  await Promise.all([worker(), worker(), worker()]);
  await Promise.all(
    [...assets].map((asset) => fetch(asset).catch(() => undefined)),
  );
  if (ok > 0) {
    const all = downloadedCourses();
    all[courseSlug] = new Date().toISOString();
    try {
      localStorage.setItem(DOWNLOADED_KEY, JSON.stringify(all));
    } catch {
      // sem localStorage: as páginas ficam guardadas mesmo assim
    }
  }
  return ok;
}
