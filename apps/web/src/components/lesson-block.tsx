import { FunctionPlot } from "@/components/function-plot";
import { MathText } from "@/components/math-text";
import { Reveal, Solution } from "@/components/solution";
import type { Block } from "@/content/aulas/types";

const scroll = "overflow-x-auto overflow-y-hidden";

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
    case "warning":
      return (
        <div className="rounded-xl bg-amber-50 px-4 py-3 text-ink-800">
          <p className="text-sm font-semibold text-amber-700">Cuidado</p>
          <div className={`${scroll} mt-1 py-0.5 leading-relaxed`}>
            <MathText>{block.text}</MathText>
          </div>
        </div>
      );
    case "example":
      return (
        <div className="rounded-xl px-4 py-3 ring-1 ring-inset ring-ink-200">
          <p className="text-sm font-semibold text-ink-900">Exemplo</p>
          <div className={`${scroll} mt-1 py-1 leading-relaxed text-ink-800`}>
            <MathText>{block.statement}</MathText>
          </div>
          <Reveal show="Ver a resolução" hide="Esconder a resolução">
            <Solution steps={block.steps} answer={block.answer} />
          </Reveal>
        </div>
      );
    case "plot":
      return <FunctionPlot plot={block.plot} id={id} />;
  }
}
