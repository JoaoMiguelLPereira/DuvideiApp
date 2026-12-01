import "katex/dist/katex.min.css";

import type { ReactNode } from "react";

/** Os cartões têm fórmulas: carrega o estilo delas. */
export default function FlashcardsLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return <>{children}</>;
}
