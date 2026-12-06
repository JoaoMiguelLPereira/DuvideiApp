import type { ReactNode } from "react";

import { MathText } from "@/components/math-text";

/** Caixa com título para as partes didáticas da resolução. */
function Box({ title, tone, children }: { title: string; tone: "info" | "warn" | "key"; children: ReactNode }) {
  const tones = {
    info: "bg-brand-50/60 ring-brand-100 text-ink-700 [&>h4]:text-link-700",
    warn: "bg-amber-50 ring-amber-100 text-ink-800 [&>h4]:text-amber-700",
    key: "bg-ink-50 ring-ink-200 text-ink-700 [&>h4]:text-ink-900",
  } as const;
  return (
    <section className={`mt-4 overflow-x-auto overflow-y-hidden rounded-xl px-4 py-3 text-sm leading-relaxed ring-1 ring-inset ${tones[tone]}`}>
      <h4 className="mb-1 text-xs font-semibold uppercase tracking-wide">{title}</h4>
      {children}
    </section>
  );
}

/**
 * Resolução completa: entendendo a questão, figura, passos numerados,
 * resposta, armadilhas e a receita para a prova (as partes que existirem).
 */
export function Solution({
  steps,
  answer,
  understand,
  pitfalls,
  takeaway,
  figure,
}: {
  steps: string[];
  answer: string;
  understand?: string;
  pitfalls?: string[];
  takeaway?: string;
  figure?: ReactNode;
}) {
  return (
    <>
      {understand ? (
        <Box title="Entendendo a questão" tone="info">
          <MathText>{understand}</MathText>
        </Box>
      ) : null}

      {figure ? <div className="mt-4">{figure}</div> : null}

      {understand ? <h4 className="mt-5 text-sm font-semibold text-ink-900">Passo a passo</h4> : null}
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

      {pitfalls && pitfalls.length > 0 ? (
        <Box title="⚠ Onde a galera erra" tone="warn">
          <ul className="list-disc space-y-1.5 pl-5">
            {pitfalls.map((item, index) => (
              <li key={index}>
                <MathText>{item}</MathText>
              </li>
            ))}
          </ul>
        </Box>
      ) : null}

      {takeaway ? (
        <Box title="🎯 Leve para a prova" tone="key">
          <MathText>{takeaway}</MathText>
        </Box>
      ) : null}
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
