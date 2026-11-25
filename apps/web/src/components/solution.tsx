import type { ReactNode } from "react";

import { MathText } from "@/components/math-text";

/** Passos numerados e resposta. */
export function Solution({ steps, answer }: { steps: string[]; answer: string }) {
  return (
    <>
      <ol className="mt-4 space-y-4">
        {steps.map((step, index) => (
          <li key={index} className="flex gap-3">
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-ink-100 text-xs font-medium text-ink-600">
              {index + 1}
            </span>
            <div className="min-w-0 flex-1 overflow-x-auto overflow-y-hidden py-0.5 text-sm leading-relaxed text-ink-700">
              <MathText>{step}</MathText>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-4 overflow-x-auto overflow-y-hidden rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
        <span className="font-semibold">Resposta: </span>
        <MathText>{answer}</MathText>
      </div>
    </>
  );
}

/** Conteúdo que só aparece quando a pessoa pede. */
export function Reveal({
  show,
  hide,
  children,
}: {
  show: string;
  hide: string;
  children: ReactNode;
}) {
  return (
    // dá para abrir antes de o React carregar; não é divergência
    <details className="group mt-4" suppressHydrationWarning>
      <summary className="w-fit cursor-pointer list-none rounded-lg text-sm font-medium text-link-700 hover:underline [&::-webkit-details-marker]:hidden">
        <span className="group-open:hidden">{show}</span>
        <span className="hidden group-open:inline">{hide}</span>
      </summary>
      {children}
    </details>
  );
}
