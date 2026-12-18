/**
 * Token adicionado ao user agent pela casca nativa (Capacitor).
 * Precisa bater com `appendUserAgent` em `apps/mobile/capacitor.config.ts`.
 */
export const NATIVE_UA_TOKEN = "FokarApp/";

/** Verifica no servidor se a requisição veio da casca nativa (Capacitor). */
export function isNativeAppUserAgent(ua: string | null | undefined): boolean {
  return Boolean(ua && ua.includes(NATIVE_UA_TOKEN));
}

/**
 * Script inline executado no `<head>` antes da hidratação para marcar
 * `data-native="1"` no `<html>` quando o site está rodando dentro do app.
 */
export const NATIVE_SCRIPT = `(function(){try{if(navigator.userAgent.indexOf("FokarApp/")!==-1)document.documentElement.dataset.native="1";}catch(e){}})();`;
