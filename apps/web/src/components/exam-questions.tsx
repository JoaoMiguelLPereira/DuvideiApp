import { ExamOptions } from "@/components/exam-options";
import { ExamText } from "@/components/exam-text";
import { FunctionPlot } from "@/components/function-plot";
import { MathText } from "@/components/math-text";
import { NoCopy } from "@/components/no-copy";
import { PremiumLock } from "@/components/premium-lock";
import { Reveal, Solution } from "@/components/solution";
import { Card, CardContent } from "@/components/ui/card";
import { correctOption, type ExamQuestion } from "@/content/provas/utils";

const LETTERS = "ABCDEFGHIJKLMN";

/**
 * Questões numeradas com enunciado, figuras, alternativas e a resolução
 * escondida. Usado pelas provas anteriores e pelas listas de exercícios.
 */
export function ExamQuestions({
  questions,
  idPrefix,
  locked = false,
}: {
  questions: ExamQuestion[];
  /** prefixo único dos ids dos gráficos, ex.: o slug da prova */
  idPrefix: string;
  /**
   * Correção só no premium: sem ela, gabarito e resolução nem saem do
   * servidor (as alternativas aparecem sem a conferência).
   */
  locked?: boolean;
}) {
  return (
    <NoCopy>
      <ol className="space-y-4">
        {questions.map((question, index) => {
          const correct = locked ? null : correctOption(question);
          return (
            <li key={index}>
              <Card>
                <CardContent className="space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">
                    {question.label ?? `Questão ${index + 1}`}
                    {question.points ? ` · ${question.points}` : ""}
                  </p>

                  <div className="text-sm leading-relaxed text-ink-800">
                    <ExamText text={question.statement} />
                  </div>

                  {question.statementPlot ? (
                    <FunctionPlot
                      plot={question.statementPlot}
                      id={`${idPrefix}-${index}-enunciado`}
                    />
                  ) : null}

                  {question.figures ? (
                    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      {question.figures.map((figure) => (
                        <li key={figure.label}>
                          <p className="mb-1 text-center text-sm font-semibold text-ink-700">
                            {figure.label}
                          </p>
                          <FunctionPlot
                            plot={figure.plot}
                            id={`${idPrefix}-${index}-${figure.label}`}
                          />
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {question.options && correct !== null ? (
                    <ExamOptions
                      correct={correct}
                      options={question.options.map((option, position) => (
                        <MathText key={position}>{option}</MathText>
                      ))}
                    />
                  ) : question.options ? (
                    <ol className="grid gap-2 text-sm text-ink-700 sm:grid-cols-2">
                      {question.options.map((option, position) => (
                        <li
                          key={position}
                          className="flex gap-2 rounded-lg bg-ink-50 px-3 py-2 ring-1 ring-inset ring-ink-100"
                        >
                          <span className="font-semibold text-ink-500">
                            ({LETTERS[position]})
                          </span>
                          <span className="min-w-0 overflow-x-auto overflow-y-hidden">
                            <MathText>{option}</MathText>
                          </span>
                        </li>
                      ))}
                    </ol>
                  ) : null}

                  {question.plot ? (
                    <FunctionPlot plot={question.plot} id={`${idPrefix}-${index}`} />
                  ) : null}

                  {question.hint ? (
                    <Reveal show="💡 Me dá só uma dica" hide="Esconder a dica">
                      <div className="mt-3 overflow-x-auto overflow-y-hidden rounded-xl bg-brand-50/60 px-4 py-3 text-sm leading-relaxed text-ink-700 ring-1 ring-inset ring-brand-100">
                        <MathText>{question.hint}</MathText>
                      </div>
                    </Reveal>
                  ) : null}

{locked ? (
                    <PremiumLock title="Correção no premium">
                      A resolução completa e o gabarito desta questão são do Fokar Premium.
                    </PremiumLock>
                  ) : (
                                    <Reveal show="Ver resolução" hide="Esconder resolução">
                    <Solution
                      steps={question.steps}
                      answer={question.answer}
                      understand={question.understand}
                      pitfalls={question.pitfalls}
                      takeaway={question.takeaway}
                      figure={
                        question.solutionPlot ? (
                          <FunctionPlot plot={question.solutionPlot} id={`${idPrefix}-${index}-resolucao`} />
                        ) : undefined
                      }
                    />
                  </Reveal>
                  )}
                </CardContent>
              </Card>
            </li>
          );
        })}
      </ol>
    </NoCopy>
  );
}
