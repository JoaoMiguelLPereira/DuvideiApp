"use client";

import { useEffect } from "react";

import { Alert } from "@/components/ui/badge";
import { oauthErrorMessage } from "@/lib/auth-messages";

/**
 * Mostra o `?error=` que o Auth.js deixa na URL e tira o parâmetro do endereço,
 * para o aviso não se repetir no F5 nem atrapalhar o login por senha.
 */
export function OAuthErrorNotice({ code }: { code: string }) {
  const message = oauthErrorMessage(code);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (!url.searchParams.has("error")) return;
    url.searchParams.delete("error");
    window.history.replaceState(null, "", url);
  }, []);

  if (!message) return null;

  return <Alert tone="error">{message}</Alert>;
}
