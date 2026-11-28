import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { ExamText } from "@/components/exam-text";
import { FunctionPlot } from "@/components/function-plot";
import { MathText } from "@/components/math-text";
import { Reveal, Solution } from "@/components/solution";
import { Card, CardContent } from "@/components/ui/card";
import { findCourse, findInstitution } from "@/content/aulas";
import { EXAM_SOURCES, findExam } from "@/content/provas";
import { getCurrentUser } from "@/lib/session";

type Params = Promise<{ curso: string; prova: string }>;

const LETTERS = "ABCDEFGHIJKLMN";

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { curso, prova } = await params;
  const course = findCourse(curso);
  const exam = findExam(curso, prova);
  return {
    title:
      course && exam
        ? `${exam.title} ${exam.semester} de ${course.title}`
        : "Prova não encontrada",
  };
}

export default async function ProvaPage({ params }: { params: Params }) {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const { curso, prova } = await params;
  const course = findCourse(curso);
  const exam = findExam(curso, prova);
  if (!course || !exam) notFound();

  const institution = findInstitution(course.institution);
  const source = EXAM_SOURCES[course.slug];

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <Link
          href={`/aulas/${course.slug}/provas`}
          className="text-sm font-medium text-link-700 hover:underline"
        >
          ← Provas anteriores de {course.title}
        </Link>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-ink-900">
          {exam.title} {exam.semester}
          {institution ? (
            <span className="ml-2 align-middle text-sm font-medium text-ink-400">
              {institution.short}
            </span>
          ) : null}
        </h1>
        <p className="mt-1 text-sm text-ink-500">
          {exam.details} · {exam.questions.length} questões.{" "}
          <a
            href={exam.source}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-link-700 hover:underline"
          >
            Ver a prova original (PDF)
          </a>
        </p>
      </div>

      <ol className="space-y-4">
        {exam.questions.map((question, index) => (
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

                {question.figures ? (
                  <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    {question.figures.map((figure) => (
                      <li key={figure.label}>
                        <p className="mb-1 text-center text-sm font-semibold text-ink-700">
                          {figure.label}
                        </p>
                        <FunctionPlot
                          plot={figure.plot}
                          id={`${exam.slug}-${index}-${figure.label}`}
                        />
                      </li>
                    ))}
                  </ul>
                ) : null}

                {question.options ? (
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
                  <FunctionPlot plot={question.plot} id={`${exam.slug}-${index}`} />
                ) : null}

                <Reveal show="Ver resolução" hide="Esconder resolução">
                  <Solution steps={question.steps} answer={question.answer} />
                </Reveal>
              </CardContent>
            </Card>
          </li>
        ))}
      </ol>

      {source ? (
        <p className="text-xs text-ink-400">
          Enunciado da prova publicada pelo{" "}
          <a
            href={source.url}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-link-700 hover:underline"
          >
            {source.label}
          </a>
          . A resolução é do Fokar.
        </p>
      ) : null}
    </div>
  );
}
