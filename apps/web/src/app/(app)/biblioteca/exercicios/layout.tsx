import "katex/dist/katex.min.css";

import type { ReactNode } from "react";

/** Carrega o estilo das fórmulas só nas telas de exercícios. */
export default function ExerciciosLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return <div className="mx-auto max-w-3xl space-y-6">{children}</div>;
}
