import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { CourseTabs } from "@/components/course-tabs";
import { MathText } from "@/components/math-text";
import { RateLimitNotice } from "@/components/rate-limit-notice";
import { Reveal, Solution } from "@/components/solution";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { findArea, findInstitution } from "@/content/aulas";
import { listsOf } from "@/content/listas";
import { loadExamsOf } from "@/content/provas/loader";
import { simuladosOf } from "@/content/simulados";
import {
  coursePath,
  examPath,
  examsPath,
  lessonPath,
  resolveCourseByToken,
  simuladoPath,
} from "@/lib/content-paths";
import { checkMaterialRateLimit } from "@/lib/material-guard";
import { getCurrentUser } from "@/lib/session";
import { formulasOf, pickQuestions } from "@/lib/vespera";

type Params = Promise<{ curso: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const user = await getCurrentUser();
  if (!user) return { title: "Curso não encontrado" };
  const course = resolveCourseByToken(user.id, (await params).curso);
  return { title: course ? `Véspera de prova: ${course.title}` : "Curso não encontrado" };
}

export default async function VesperaPage({ params }: { params: Params }) {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const limit = await checkMaterialRateLimit(user.id);
  if (!limit.allowed) {
    return <RateLimitNotice retryAfterSeconds={limit.retryAfterSeconds} />;
  }

  const course = resolveCourseByToken(user.id, (await params).curso);
  if (!course) notFound();

  const institution = findInstitution(course.institution);
  const area = findArea(course.area);
  const exams = await loadExamsOf(course.slug);
  const lists = listsOf(course.slug);
  const finalSimulado = simuladosOf(course).find((item) => item.slug === "final");
  const latestExam = [...exams].sort((a, b) =>
    b.semester.localeCompare(a.semester, "pt-BR", { numeric: true }),
  )[0];
  const questions = pickQuestions(course);
  const summary = course.modules
    .map((module) => ({
      title: module.title,
      lessons: module.lessons
        .map((lesson) => ({ lesson, formulas: formulasOf(lesson) }))
        .filter((item) => item.formulas.length > 0),
    }))
    .filter((module) => module.lessons.length > 0);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <Link
          href={`/aulas?area=${course.area}&versao=${institution?.slug ?? "geral"}`}
          prefetch={false}
          className="text-sm font-medium text-link-700 hover:underline"
        >
          ← {area?.title ?? "Aulas"}
          {institution ? ` da ${institution.short}` : ""}
        </Link>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-ink-900">
          {course.title}
          {institution ? (
            <span className="ml-2 align-middle text-sm font-medium text-ink-400">
              {institution.short}
            </span>
          ) : null}
        </h1>
        <p className="mt-1 text-sm text-ink-500">
          Prova amanhã? Este é o roteiro curto: revisar o resumo, fazer 10 questões no
          nível de prova e treinar com uma prova inteira.
        </p>
      </div>

      <CourseTabs
        basePath={coursePath(user.id, course.slug)}
        active="vespera"
        examCount={exams.length}
        listCount={lists.length}
      />

      <ol className="grid gap-2 sm:grid-cols-3">
        {[
          ["1", "Resumo", "≈ 20 min", "#resumo"],
          ["2", `${questions.length} questões`, "≈ 1 h", "#questoes"],
          ["3", "Prova para treinar", "com cronômetro", "#prova"],
        ].map(([number, title, time, href]) => (
          <li key={number}>
            <a
              href={href}
              className="flex items-center gap-3 rounded-xl bg-surface px-4 py-3 ring-1 ring-ink-200 hover:ring-brand-300"
            >
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-600 text-sm font-semibold text-white">
                {number}
              </span>
              <span>
                <span className="block text-sm font-semibold text-ink-900">{title}</span>
                <span className="block text-xs text-ink-500">{time}</span>
              </span>
            </a>
          </li>
        ))}
      </ol>

      <section id="resumo" className="scroll-mt-20 space-y-3">
        <h2 className="text-lg font-semibold text-ink-900">1. Resumo para revisar</h2>
        {summary.length === 0 ? (
          <p className="text-sm text-ink-500">Esta matéria ainda não tem fórmulas destacadas.</p>
        ) : (
          summary.map((module, moduleIndex) => (
            <details
              key={moduleIndex}
              open={moduleIndex === 0}
              className="group rounded-xl bg-surface ring-1 ring-ink-200"
            >
              <summary className="cursor-pointer list-none px-4 py-3 text-sm font-semibold text-ink-900 [&::-webkit-details-marker]:hidden">
                {module.title || course.title}
                <span className="ml-2 text-xs font-normal text-ink-400">
                  {module.lessons.length} {module.lessons.length === 1 ? "tema" : "temas"}
                </span>
              </summary>
              <div className="space-y-4 border-t border-ink-100 px-4 py-3">
                {module.lessons.map(({ lesson, formulas }) => (
                  <div key={lesson.slug}>
                    <Link
                      href={lessonPath(user.id, course.slug, lesson.slug)}
                      prefetch={false}
                      className="text-sm font-medium text-link-700 hover:underline"
                    >
                      {lesson.title}
                    </Link>
                    <ul className="mt-1.5 space-y-2">
                      {formulas.map((formula, index) => (
                        <li
                          key={index}
                          className="overflow-x-auto overflow-y-hidden rounded-lg bg-ink-50 px-3 py-2 text-sm text-ink-700"
                        >
                          <p className="text-xs font-semibold text-ink-500">
                            <MathText>{formula.title}</MathText>
                          </p>
                          <MathText>{formula.text}</MathText>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </details>
          ))
        )}
      </section>

      <section id="questoes" className="scroll-mt-20 space-y-3">
        <div>
          <h2 className="text-lg font-semibold text-ink-900">
            2. {questions.length} questões no nível de prova
          </h2>
          <p className="text-sm text-ink-500">
            Uma de cada tema, na ordem da matéria. Tente sozinho; travou, abra só o
            próximo passo.
          </p>
        </div>
        {questions.map(({ lesson, exercise }, index) => (
          <Card key={index}>
            <CardContent className="py-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-ink-900">Questão {index + 1}</h3>
                <Link
                  href={lessonPath(user.id, course.slug, lesson.slug)}
                  prefetch={false}
                  className="text-xs"
                >
                  <Badge variant="brand">{lesson.title}</Badge>
                </Link>
              </div>
              <div className="mt-3 overflow-x-auto overflow-y-hidden py-1 text-base leading-relaxed text-ink-800">
                <MathText>{exercise.statement}</MathText>
              </div>
              <Reveal show="Ver uma dica" hide="Esconder a dica">
                <div className="mt-2 overflow-x-auto overflow-y-hidden rounded-xl bg-brand-50 px-4 py-3 text-sm text-ink-800">
                  <MathText>{exercise.hint}</MathText>
                </div>
              </Reveal>
              <Reveal show="Ver a resolução" hide="Esconder a resolução">
                <Solution
                  steps={exercise.steps}
                  answer={exercise.answer}
                  understand={exercise.understand}
                  pitfalls={exercise.pitfalls}
                  takeaway={exercise.takeaway}
                />
              </Reveal>
            </CardContent>
          </Card>
        ))}
      </section>

      <section id="prova" className="scroll-mt-20 space-y-3">
        <h2 className="text-lg font-semibold text-ink-900">3. Uma prova para treinar</h2>
        <Card>
          <CardContent className="space-y-3 py-4 text-sm text-ink-700">
            {latestExam ? (
              <>
                <p>
                  Faça como se fosse a prova de verdade: cronômetro ligado, sem olhar a
                  resolução até terminar.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Link
                    href={examPath(user.id, course.slug, latestExam.slug)}
                    prefetch={false}
                    className="rounded-lg bg-brand-600 px-3 py-2 text-sm font-medium text-white hover:bg-brand-700"
                  >
                    {latestExam.title} {latestExam.semester} (a mais recente)
                  </Link>
                  <Link
                    href={examsPath(user.id, course.slug)}
                    prefetch={false}
                    className="rounded-lg px-3 py-2 text-sm font-medium text-link-700 ring-1 ring-inset ring-ink-200 hover:bg-ink-50"
                  >
                    Todas as {exams.length} provas
                  </Link>
                </div>
              </>
            ) : finalSimulado ? (
              <>
                <p>
                  Ainda não temos provas anteriores desta matéria, mas o simulado final
                  cobre a matéria toda no formato de prova.
                </p>
                <Link
                  href={simuladoPath(user.id, course.slug, finalSimulado.slug)}
                  prefetch={false}
                  className="inline-block rounded-lg bg-brand-600 px-3 py-2 text-sm font-medium text-white hover:bg-brand-700"
                >
                  Fazer o simulado final
                </Link>
              </>
            ) : (
              <p>Ainda não temos provas anteriores desta matéria.</p>
            )}
            <p className="text-xs text-ink-500">
              Tem uma prova antiga de {course.title}?{" "}
              <Link href="/enviar-prova" prefetch={false} className="font-medium text-link-700 hover:underline">
                Mande para a gente
              </Link>{" "}
              e a equipe publica com gabarito.
            </p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
