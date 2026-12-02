"use client";

import { useEffect, useRef } from "react";

const STORAGE_KEY = "sessao-conta";
/** Valor guardado quando ninguém está logado. */
const SIGNED_OUT = "-";

/**
 * Mantém a aba na mesma conta do cookie de login.
 *
 * O Next guarda páginas já visitadas e pré-carregadas na memória da aba. Se a
 * conta muda (entrar, cadastrar, sair, Google) sem recarregar, essas páginas
 * da conta anterior continuam aparecendo e brigam com os redirecionamentos do
 * servidor; em uma aba antiga isso virava um vai e volta sem fim entre
 * `/feed` e `/verificar-email`. Aqui:
 *
 * - se a conta desta aba muda, a página é recarregada inteira, o que apaga as
 *   páginas guardadas;
 * - a troca fica registrada no `localStorage`, e as outras abas do site, que
 *   recebem o evento `storage`, também recarregam se estiverem em outra conta.
 */
export function AuthSync({ userId }: { userId: string | null }) {
  const current = userId ?? SIGNED_OUT;
  const shown = useRef(current);

  // a conta mudou nesta aba sem recarregar: recarrega para limpar o que ficou
  useEffect(() => {
    if (shown.current === current) return;
    shown.current = current;
    publish(current);
    window.location.reload();
  }, [current]);

  // ao abrir: avisa as outras abas se a conta mudou desde a última vez
  useEffect(() => {
    publish(shown.current);
  }, []);

  // outra aba trocou de conta: esta recarrega se ainda estiver na anterior
  useEffect(() => {
    function onStorage(event: StorageEvent) {
      if (event.key !== STORAGE_KEY || event.newValue === null) return;
      if (event.newValue !== shown.current) window.location.reload();
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  return null;
}

function publish(value: string) {
  try {
    if (localStorage.getItem(STORAGE_KEY) !== value) {
      localStorage.setItem(STORAGE_KEY, value);
    }
  } catch {
    // sem localStorage: cada aba segue só a própria recarga
  }
}
