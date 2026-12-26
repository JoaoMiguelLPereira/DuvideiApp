import { JetBrains_Mono, Nunito } from "next/font/google";

/**
 * Nunito: arredondada e grossa, para títulos, números e o corpo. Uma
 * instância só serve as duas variáveis (--font-body e, pelo globals.css,
 * --font-display), então o navegador baixa a fonte uma vez.
 */
export const bodyFont = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-body",
  display: "swap",
});

/** Títulos e marca: a mesma Nunito (ver --font-display no globals.css). */
export const displayFont = bodyFont;

/** Compatível com referências existentes da marca. */
export const wordmarkFont = displayFont;

/** Números tabulares, cronômetro e fórmulas inline. */
export const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-code",
  display: "swap",
});
