"use client";

import { useEffect } from "react";

import { safeDecode } from "@/lib/utils";

/**
 * Rola até o `#trecho` do endereço depois que a página aparece. O Next perde
 * esse salto quando a navegação passa pela tela de "Carregando...".
 */
export function ScrollToHash() {
  useEffect(() => {
    const id = safeDecode(window.location.hash.slice(1));
    if (!id) return;
    // espera um quadro para o layout assentar
    const frame = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ block: "start" });
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return null;
}
