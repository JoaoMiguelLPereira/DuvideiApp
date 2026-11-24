import katex from "katex";
import { Fragment } from "react";

/** Nomes das funções em português. */
const MACROS = {
  "\\sen": "\\operatorname{sen}",
  "\\arcsen": "\\operatorname{arcsen}",
};

/**
 * Texto com fórmulas em LaTeX entre $...$ ou $$...$$, desenhadas no servidor.
 * Só para conteúdo escrito no código: fórmula inválida interrompe a página de
 * propósito, para o erro não passar despercebido.
 */
export function MathText({ children }: { children: string }) {
  const parts = children.split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/);

  return (
    <>
      {parts.map((part, index) => {
        if (!part.startsWith("$")) {
          return <Fragment key={index}>{part}</Fragment>;
        }

        const block = part.startsWith("$$");
        const html = katex.renderToString(
          block ? part.slice(2, -2) : part.slice(1, -1),
          // KaTeX altera o objeto de macros: passa uma cópia a cada fórmula
          { displayMode: block, throwOnError: true, macros: { ...MACROS } },
        );

        return (
          <span
            key={index}
            className={
              block
                ? "my-2 block overflow-x-auto overflow-y-hidden py-1"
                : undefined
            }
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      })}
    </>
  );
}
