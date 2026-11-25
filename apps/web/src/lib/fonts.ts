import { Outfit } from "next/font/google";

/** Só para o nome ao lado do símbolo; baixada na compilação. */
export const wordmarkFont = Outfit({
  subsets: ["latin"],
  weight: "600",
  display: "swap",
});
