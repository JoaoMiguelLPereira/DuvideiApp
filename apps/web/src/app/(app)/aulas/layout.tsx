import "katex/dist/katex.min.css";

import type { ReactNode } from "react";

/** Carrega o estilo das fórmulas só nas aulas. */
export default function AulasLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return <>{children}</>;
}
