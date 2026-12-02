"use client";

import { useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

const LETTERS = "ABCDEFGHIJKLMN";

/**
 * Alternativas clicáveis: a errada fica vermelha, a certa fica verde. Dá para
 * tentar de novo até acertar; depois disso as alternativas travam.
 * As alternativas chegam já renderizadas (KaTeX roda no servidor).
 */
export function ExamOptions({
  options,
  correct,
}: {
  options: ReactNode[];
  /** posição da alternativa certa (0 = A) */
  correct: number;
}) {
  const [tried, setTried] = useState<number[]>([]);
  const solved = tried.includes(correct);
  const last = tried.at(-1);

  return (
    <div>
      <ol className="grid gap-2 text-sm text-ink-700 sm:grid-cols-2">
        {options.map((option, position) => {
          const picked = tried.includes(position);
          const right = picked && position === correct;
          const wrong = picked && position !== correct;

          return (
            <li key={position}>
              <button
                type="button"
                disabled={solved || picked}
                aria-pressed={picked}
                onClick={() => setTried((list) => [...list, position])}
                className={cn(
                  "flex min-h-11 w-full items-start gap-2 rounded-lg px-3 py-2.5 text-left ring-1 ring-inset transition-colors",
                  right
                    ? "bg-emerald-50 text-emerald-800 ring-2 ring-emerald-500"
                    : wrong
                      ? "bg-red-50 text-danger-700 ring-2 ring-red-500"
                      : solved
                        ? "cursor-default bg-ink-50 opacity-60 ring-ink-100"
                        : "cursor-pointer bg-ink-50 ring-ink-100 hover:bg-ink-100 hover:ring-brand-500",
                )}
              >
                <span
                  className={cn(
                    "font-semibold",
                    right
                      ? "text-emerald-800"
                      : wrong
                        ? "text-danger-700"
                        : "text-ink-500",
                  )}
                >
                  ({LETTERS[position]})
                </span>
                <span className="min-w-0 flex-1 overflow-x-auto overflow-y-hidden">
                  {option}
                </span>
                {right ? <span aria-hidden="true">✓</span> : null}
                {wrong ? <span aria-hidden="true">✗</span> : null}
              </button>
            </li>
          );
        })}
      </ol>

      <p className="mt-2 min-h-5 text-sm font-medium" aria-live="polite">
        {last === undefined ? null : solved ? (
          <span className="text-emerald-700">
            {tried.length === 1
              ? "Acertou de primeira!"
              : `Acertou! (${tried.length} tentativas)`}
          </span>
        ) : (
          <span className="text-danger-700">
            Não é a ({LETTERS[last]}). Tenta outra.
          </span>
        )}
      </p>
    </div>
  );
}
