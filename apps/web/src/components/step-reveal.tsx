"use client";

import { useState, type ReactNode } from "react";

/**
 * Resolução um passo de cada vez: o aluno tenta, trava, abre só o próximo
 * passo. A resposta e os quadros finais aparecem depois do último passo (ou
 * com "Ver tudo"). As fórmulas já chegam renderizadas pelo servidor.
 */
export function StepReveal({
  steps,
  ending,
}: {
  steps: ReactNode[];
  /** resposta, armadilhas e "leve para a prova" */
  ending: ReactNode;
}) {
  const [shown, setShown] = useState(1);
  const total = steps.length;
  const all = shown >= total;

  return (
    <>
      <ol className="mt-4 space-y-4" aria-live="polite">
        {steps.slice(0, Math.max(1, shown)).map((step, index) => (
          <li key={index} className="fokar-step-in flex gap-3">
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-ink-100 text-xs font-medium text-ink-600">
              {index + 1}
            </span>
            <div className="min-w-0 flex-1 overflow-x-auto overflow-y-hidden py-0.5 text-sm leading-relaxed text-ink-700">
              {step}
            </div>
          </li>
        ))}
      </ol>

      {all ? (
        <div className="fokar-step-in">{ending}</div>
      ) : (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShown((value) => value + 1)}
            className="rounded-lg bg-brand-50 px-3 py-1.5 text-sm font-medium text-link-700 ring-1 ring-inset ring-brand-100 hover:bg-brand-100"
          >
            Mostrar o próximo passo ({shown + 1} de {total})
          </button>
          <button
            type="button"
            onClick={() => setShown(total)}
            className="rounded-lg px-2 py-1.5 text-sm font-medium text-ink-500 hover:text-ink-800 hover:underline"
          >
            Ver tudo
          </button>
          <span className="w-full text-xs text-ink-400">
            Travou? Abra só o próximo passo e tente continuar sozinho.
          </span>
        </div>
      )}
    </>
  );
}
