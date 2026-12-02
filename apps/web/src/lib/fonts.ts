import { JetBrains_Mono, Outfit, Plus_Jakarta_Sans } from "next/font/google";

/** Fonte geométrica expressiva para títulos de impacto e marca. */
export const displayFont = Outfit({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
});

/** Compatível com referências existentes da marca. */
export const wordmarkFont = displayFont;

/** Corpo principal legível em blocos de estudo e interfaces densas. */
export const bodyFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

/** Números tabulares, cronômetro e fórmulas inline. */
export const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-code",
  display: "swap",
});
