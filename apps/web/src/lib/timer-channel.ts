/**
 * Avisa as outras abas do navegador, abertas no site, de que o cronômetro
 * mudou. Um canal só por página: quem envia não recebe o próprio aviso.
 */
let shared: BroadcastChannel | null = null;

function channel(): BroadcastChannel | null {
  if (typeof BroadcastChannel === "undefined") return null;
  shared ??= new BroadcastChannel("cronometro");
  return shared;
}

export function announceTimerChange(): void {
  channel()?.postMessage("mudou");
}

export function onTimerChange(listener: () => void): () => void {
  const target = channel();
  target?.addEventListener("message", listener);
  return () => target?.removeEventListener("message", listener);
}
