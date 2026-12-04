"use client";

import { useEffect } from "react";

/**
 * No `next dev`, tira um service worker que ficou de uma build de produção na
 * mesma porta: os arquivos do dev não têm hash no nome, então ele serviria o
 * JavaScript antigo para sempre. Recarrega uma vez para pegar o código atual.
 */
async function removeLeftoverServiceWorker(): Promise<void> {
  const registrations = await navigator.serviceWorker.getRegistrations();
  if (registrations.length === 0) return;
  await Promise.all(registrations.map((registration) => registration.unregister()));
  const keys = await caches.keys();
  await Promise.all(
    keys.filter((key) => key.startsWith("fokar-")).map((key) => caches.delete(key)),
  );
  if (navigator.serviceWorker.controller) window.location.reload();
}

/**
 * Registra o service worker (/sw.js) que torna o site instalável e mostra a
 * página offline. Só em produção: no `next dev` ele atrapalharia o HMR.
 */
export function ServiceWorkerRegister() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    if (process.env.NODE_ENV !== "production") {
      void removeLeftoverServiceWorker().catch(() => undefined);
      return;
    }

    const register = () => {
      navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {
        // sem service worker o site segue funcionando normalmente
      });
    };

    if (document.readyState === "complete") register();
    else window.addEventListener("load", register, { once: true });
  }, []);

  return null;
}
