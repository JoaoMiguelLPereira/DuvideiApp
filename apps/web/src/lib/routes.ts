/** Onde o site abre para quem já entrou. */
export const HOME_PATH = "/feed";

/** Esqueci minha senha / redefinição. */
export const FORGOT_PASSWORD_PATH = "/esqueci-senha";
export const RESET_PASSWORD_PATH = "/redefinir-senha";

/**
 * Valida caminhos internos usados em redirects e links `Voltar` (evita open
 * redirect com `//dominio`, `/\dominio` ou esquemas externos).
 */
export function safeInternalPath(
  value: unknown,
  fallback: string = HOME_PATH,
): string {
  if (typeof value !== "string") return fallback;
  if (!value.startsWith("/") || value.startsWith("//") || value.includes("\\")) {
    return fallback;
  }
  try {
    const parsed = new URL(value, "https://internal.invalid");
    if (parsed.origin !== "https://internal.invalid") return fallback;
  } catch {
    return fallback;
  }
  return value;
}
