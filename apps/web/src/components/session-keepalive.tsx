"use client";

import { useEffect } from "react";

const STORAGE_KEY = "sessao-renovada-em";
/** Renova no máximo uma vez a cada 12 horas. */
const INTERVAL_MS = 12 * 60 * 60 * 1000;

/**
 * O cookie de login (JWT, 30 dias) só ganha validade nova quando alguém chama
 * `/api/auth/session`; navegar pelas páginas não o renova. Sem isto, quem usa o
 * site todo dia é deslogado 30 dias depois do login. Aqui, ao abrir o site e
 * ao voltar para a aba, o cookie é reemitido se a última renovação for antiga.
 */
export function SessionKeepalive() {
  useEffect(() => {
    function renewIfDue() {
      let last = 0;
      try {
        last = Number(localStorage.getItem(STORAGE_KEY)) || 0;
      } catch {
        // sem localStorage: renova a cada abertura, o que também serve
      }
      if (Date.now() - last < INTERVAL_MS) return;

      void fetch("/api/auth/session", { cache: "no-store", credentials: "same-origin" })
        .then((response) => {
          if (!response.ok) return;
          try {
            localStorage.setItem(STORAGE_KEY, String(Date.now()));
          } catch {
            // ignora
          }
        })
        .catch(() => {
          // offline: tenta de novo na próxima vez
        });
    }

    renewIfDue();
    function onVisible() {
      if (document.visibilityState === "visible") renewIfDue();
    }
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, []);

  return null;
}
