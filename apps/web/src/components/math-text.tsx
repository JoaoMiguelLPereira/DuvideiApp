import katex from "katex";
import { Fragment, type ReactNode } from "react";

/** Nomes das funções em português. */
const MACROS = {
  "\\sen": "\\operatorname{sen}",
  "\\arcsen": "\\operatorname{arcsen}",
  "\\senh": "\\operatorname{senh}",
  "\\tg": "\\operatorname{tg}",
  "\\arctg": "\\operatorname{arctg}",
};

/**
 * O HTML de cada fórmula, guardado: a mesma fórmula redesenhada (um cartão
 * de duelo com cronômetro, a tela que redesenha a cada letra digitada) não
 * passa de novo pelo KaTeX. Como cada fórmula usa uma cópia nova das macros,
 * o resultado só depende do texto.
 */
const RENDERED = new Map<string, string>();
const MAX_RENDERED = 3000;

function renderFormula(tex: string, block: boolean): string {
  const key = `${block ? "B" : "I"}${tex}`;
  const cached = RENDERED.get(key);
  if (cached !== undefined) return cached;
  // KaTeX altera o objeto de macros: passa uma cópia a cada fórmula
  const html = katex.renderToString(tex, {
    displayMode: block,
    throwOnError: true,
    macros: { ...MACROS },
  });
  if (RENDERED.size >= MAX_RENDERED) RENDERED.clear();
  RENDERED.set(key, html);
  return html;
}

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
 * negrito entre **...** (pode ter fórmula dentro).
 * Só para conteúdo escrito no código: fórmula inválida interrompe a página de
 * propósito, para o erro não passar despercebido.
 */
/**
 * Código entre crases: `assim` na linha, ou em bloco entre três crases (a
 * primeira linha depois das crases pode dizer a linguagem). Dentro do código
 * nada vira fórmula nem negrito, então `x**2` e `$` ficam como estão.
 */
const CODE = /(```[\s\S]*?```|`[^`\n]+`)/;

export function MathText({ children }: { children: string }) {
  const chunks = children.split(CODE);
  if (chunks.length === 1) return <MathChunk>{children}</MathChunk>;

  return (
    <>
      {chunks.map((chunk, index) => {
        if (index % 2 === 0) {
          return chunk ? <MathChunk key={index}>{chunk}</MathChunk> : null;
        }
        if (chunk.startsWith("```")) {
          // a linguagem na primeira linha não aparece
          const body = chunk
            .slice(3, -3)
            .replace(/^[a-z+]*\n/i, "")
            .replace(/\n$/, "");
          return (
            <code
              key={index}
              className="my-2 block overflow-x-auto whitespace-pre rounded-lg bg-[#111827] px-4 py-3 font-mono text-[13px] leading-relaxed text-[#e5e7eb]"
            >
              {body}
            </code>
          );
        }
        return (
          <code
            key={index}
            className="rounded bg-ink-100 px-1 py-0.5 font-mono text-[0.9em] text-ink-800"
          >
            {chunk.slice(1, -1)}
          </code>
        );
      })}
    </>
  );
}

function MathChunk({ children }: { children: string }) {
  const parts = children.split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/);

  // O negrito pode abraçar fórmulas (**Até $b$.**): cada ** fora das fórmulas
  // liga ou desliga. Com ** sem par, nada vira negrito.
  const markers = parts
    .filter((part) => !part.startsWith("$"))
    .reduce((count, part) => count + (part.split("**").length - 1), 0);
  const boldEnabled = markers % 2 === 0;
  let bold = false;

  const wrap = (node: ReactNode, key: number | string) =>
    bold ? (
      <strong key={key} className="font-semibold">
        {node}
      </strong>
    ) : (
      <Fragment key={key}>{node}</Fragment>
    );

  return (
    <>
      {parts.map((part, index) => {
        if (!part.startsWith("$")) {
          // a pontuação do começo já foi junto com a fórmula anterior
          const text = isShortFormula(parts[index - 1])
            ? part.slice(leadingPunctuation(part).length)
            : part;
          if (!boldEnabled) return <Fragment key={index}>{text}</Fragment>;

          return (
            <Fragment key={index}>
              {text.split("**").map((piece, position) => {
                if (position > 0) bold = !bold;
                return piece ? wrap(piece, position) : null;
              })}
            </Fragment>
          );
        }

        const block = part.startsWith("$$");
        const html = renderFormula(
          block ? part.slice(2, -2) : part.slice(1, -1),
          block,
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

        return wrap(
          after ? (
            <span className="whitespace-nowrap">
              {formula}
              {after}
            </span>
          ) : (
            formula
          ),
          index,
        );
      })}
    </>
  );
}
