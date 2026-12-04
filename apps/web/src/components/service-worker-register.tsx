"use client";

import { useEffect } from "react";

/**
 * Registra o service worker (/sw.js) que torna o site instalável e mostra a
 * página offline. Só em produção: no `next dev` ele atrapalharia o HMR.
 */
export function ServiceWorkerRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (!("serviceWorker" in navigator)) return;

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
