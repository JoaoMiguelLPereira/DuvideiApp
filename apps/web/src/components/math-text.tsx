import katex from "katex";
import { Fragment } from "react";

/** Nomes das funções em português. */
const MACROS = {
  "\\sen": "\\operatorname{sen}",
  "\\arcsen": "\\operatorname{arcsen}",
};

/** Fórmulas até este tamanho não se separam da pontuação que vem depois. */
const SHORT = 24;

function isShortFormula(part: string | undefined): boolean {
  return (
    part !== undefined &&
    part.startsWith("$") &&
    !part.startsWith("$$") &&
    part.length <= SHORT
  );
}

function leadingPunctuation(part = ""): string {
  return /^[.,;:!?)]+/.exec(part)?.[0] ?? "";
}

/**
 * Texto com fórmulas em LaTeX entre $...$ ou $$...$$, desenhadas no servidor, e
 * negrito entre **...** (sem fórmula dentro).
 * Só para conteúdo escrito no código: fórmula inválida interrompe a página de
 * propósito, para o erro não passar despercebido.
 */
export function MathText({ children }: { children: string }) {
  const parts = children.split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/);

  return (
    <>
      {parts.map((part, index) => {
        if (!part.startsWith("$")) {
          // a pontuação do começo já foi junto com a fórmula anterior
          const text = isShortFormula(parts[index - 1])
            ? part.slice(leadingPunctuation(part).length)
            : part;

          return (
            <Fragment key={index}>
              {text.split(/\*\*([^*]+)\*\*/).map((piece, position) =>
                position % 2 === 1 ? (
                  <strong key={position} className="font-semibold">
                    {piece}
                  </strong>
                ) : (
                  piece
                ),
              )}
            </Fragment>
          );
        }

        const block = part.startsWith("$$");
        const html = katex.renderToString(
          block ? part.slice(2, -2) : part.slice(1, -1),
          // KaTeX altera o objeto de macros: passa uma cópia a cada fórmula
          { displayMode: block, throwOnError: true, macros: { ...MACROS } },
        );
        const formula = (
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
        const after = isShortFormula(part)
          ? leadingPunctuation(parts[index + 1])
          : "";

        return after ? (
          <span key={index} className="whitespace-nowrap">
            {formula}
            {after}
          </span>
        ) : (
          formula
        );
      })}
    </>
  );
}
