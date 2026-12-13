"use client";

import { useEffect, useState } from "react";

import type katexType from "katex";

import { cn } from "@/lib/utils";

type Katex = typeof katexType;

const MATH = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/;
const MACROS = {
  "\\sen": "\\operatorname{sen}",
  "\\arcsen": "\\operatorname{arcsen}",
  "\\senh": "\\operatorname{senh}",
  "\\tg": "\\operatorname{tg}",
  "\\arctg": "\\operatorname{arctg}",
};

// o KaTeX só baixa quando algum texto tem fórmula, e uma vez por página
let loaded: Katex | null = null;
let loading: Promise<Katex> | null = null;

function loadKatex(): Promise<Katex> {
  loading ??= import("katex").then((module) => (loaded = module.default));
  return loading;
}

/**
 * Texto escrito por pessoas (perguntas e respostas) com fórmulas entre $...$
 * ou $$...$$. Diferente do `MathText`, fórmula inválida não quebra nada: vira
 * texto vermelho. `trust: false` barra \href, \url e afins, então o HTML do
 * KaTeX é seguro de injetar.
 */
export function UserMathText({ text, className }: { text: string; className?: string }) {
  const hasMath = MATH.test(text);
  const [katex, setKatex] = useState<Katex | null>(loaded);

  useEffect(() => {
    if (hasMath && !katex) void loadKatex().then(setKatex);
  }, [hasMath, katex]);

  return (
    <div className={cn("whitespace-pre-wrap break-words", className)}>
      {text.split(MATH).map((part, index) => {
        if (index % 2 === 0 || !katex) return part;
        const display = part.startsWith("$$");
        const source = part.slice(display ? 2 : 1, display ? -2 : -1);
        const html = katex.renderToString(source, {
          displayMode: display,
          throwOnError: false,
          trust: false,
          strict: "ignore",
          maxSize: 10,
          maxExpand: 100,
          macros: { ...MACROS },
        });
        return (
          <span
            key={index}
            className={display ? "block overflow-x-auto py-1" : undefined}
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      })}
    </div>
  );
}
