import { FunctionPlot } from "@/components/function-plot";
import { LessonCheckpoint } from "@/components/lesson-checkpoint";
import { MathText } from "@/components/math-text";
import { Reveal, Solution } from "@/components/solution";
import type { Block } from "@/content/aulas/types";

const scroll = "overflow-x-auto overflow-y-hidden";

const compareTones = {
  good: "bg-emerald-50/70 ring-emerald-200 [&>p]:text-emerald-800",
  bad: "bg-red-50/60 ring-red-200 [&>p]:text-red-800",
  neutral: "bg-surface ring-ink-200 [&>p]:text-ink-900",
} as const;

export function LessonBlock({ block, id }: { block: Block; id: string }) {
  switch (block.type) {
    case "text":
      return (
        <p className={`${scroll} py-0.5 leading-relaxed text-ink-700`}>
          <MathText>{block.text}</MathText>
        </p>
      );
    case "list":
      return (
        <ul className="list-disc space-y-2 pl-5 leading-relaxed text-ink-700 marker:text-ink-400">
          {block.items.map((item) => (
            <li key={item}>
              <div className={`${scroll} py-0.5`}>
                <MathText>{item}</MathText>
              </div>
            </li>
          ))}
        </ul>
      );
    case "formula":
      return (
        <div className="rounded-xl bg-brand-50 px-4 py-3 text-ink-800">
          <p className="text-sm font-semibold text-link-700">{block.title}</p>
          <div className={`${scroll} mt-1 py-0.5 leading-relaxed`}>
            <MathText>{block.text}</MathText>
          </div>
        </div>
      );
    case "intuition":
      return (
        <div className="rounded-xl bg-accent-50/70 px-4 py-3 text-ink-800 ring-1 ring-inset ring-accent-200/70">
          <p className="text-sm font-semibold text-accent-700">
            {block.title ?? "A ideia por trás"}
          </p>
          <div className={`${scroll} mt-1 py-0.5 leading-relaxed`}>
            <MathText>{block.text}</MathText>
          </div>
        </div>
      );
    case "recipe":
      return (
        <div className="rounded-xl bg-ink-50 px-4 py-3.5 text-ink-800 ring-1 ring-inset ring-ink-200">
          <p className="text-sm font-semibold text-ink-900">{block.title}</p>
          <ol className="mt-2.5 space-y-2.5">
            {block.steps.map((step, index) => (
              <li key={index} className="flex gap-3">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-100 text-xs font-semibold text-link-700">
                  {index + 1}
                </span>
                <div className={`${scroll} min-w-0 flex-1 py-0.5 text-sm leading-relaxed text-ink-700`}>
                  <MathText>{step}</MathText>
                </div>
              </li>
            ))}
          </ol>
        </div>
      );
    case "compare":
      return (
        <div className="rounded-xl bg-ink-50/70 p-3.5 ring-1 ring-inset ring-ink-200">
          <p className="text-sm font-semibold text-ink-900">{block.title}</p>
          <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
            {[block.left, block.right].map((col) => (
              <div
                key={col.label}
                className={`rounded-lg px-3.5 py-2.5 ring-1 ring-inset ${compareTones[col.tone ?? "neutral"]}`}
              >
                <p className="text-xs font-semibold uppercase tracking-wide">
                  {col.label}
                </p>
                <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-ink-700 marker:text-ink-400">
                  {col.items.map((item) => (
                    <li key={item}>
                      <div className={`${scroll} py-0.5`}>
                        <MathText>{item}</MathText>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      );
    case "checkpoint":
      return (
        <LessonCheckpoint
          question={<MathText>{block.question}</MathText>}
          options={block.options.map((opt) => ({
            label: <MathText>{opt.label}</MathText>,
            correct: opt.correct,
            feedback: <MathText>{opt.feedback}</MathText>,
          }))}
        />
      );
    case "warning":
      return (
        <div className="rounded-xl bg-amber-50 px-4 py-3 text-ink-800">
          <p className="text-sm font-semibold text-amber-700">Cuidado</p>
          <div className={`${scroll} mt-1 py-0.5 leading-relaxed`}>
            <MathText>{block.text}</MathText>
          </div>
        </div>
      );
    case "example": {
      const solution = (
        <Solution
          understand={block.understand}
          steps={block.steps}
          answer={block.answer}
          pitfalls={block.pitfalls}
          takeaway={block.takeaway}
        />
      );
      return (
        <div className="rounded-xl px-4 py-3.5 ring-1 ring-inset ring-ink-200">
          <p className="text-sm font-semibold text-ink-900">
            {block.title ?? (block.open ? "Exemplo guiado" : "Exemplo")}
          </p>
          <div className={`${scroll} mt-1 py-1 leading-relaxed text-ink-800`}>
            <MathText>{block.statement}</MathText>
          </div>
          {block.open ? (
            solution
          ) : (
            <Reveal show="Ver a resolução" hide="Esconder a resolução">
              {solution}
            </Reveal>
          )}
        </div>
      );
    }
    case "plot":
      return <FunctionPlot plot={block.plot} id={id} />;
  }
}
