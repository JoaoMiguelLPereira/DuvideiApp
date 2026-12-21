import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { CourseTabs } from "@/components/course-tabs";
import { FlashcardsCta } from "@/components/flashcards-cta";
import { OfflineDownload } from "@/components/offline-download";
import { CheckIcon } from "@/components/lesson-done-button";
import { RateLimitNotice } from "@/components/rate-limit-notice";
import {
  countExercises,
  findArea,
  findInstitution,
} from "@/content/aulas";
import { deckOf } from "@/content/flashcards";
import { listsOf } from "@/content/listas";
import { loadExamsOf } from "@/content/provas/loader";
import { simuladosOf, type Simulado } from "@/content/simulados";
import {
  coursePath,
  examPath,
  examsPath,
  flashcardsCoursePath,
  lessonPath,
  resolveCourseByToken,
  simuladoPath,
} from "@/lib/content-paths";
import { checkMaterialRateLimit } from "@/lib/material-guard";
import { getCurrentUser } from "@/lib/session";
import { cn } from "@/lib/utils";
import { getDueCounts } from "@/server/flashcards";
import { getCompletedLessons } from "@/server/lesson-progress";
import { lessonsWithVideo } from "@/server/lesson-videos";

type Params = Promise<{ curso: string }>;

/** seta que gira quando a aula abre */
function ChevronIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-4 shrink-0 text-ink-400 transition-transform group-open/aula:rotate-180"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const user = await getCurrentUser();
  if (!user) return { title: "Aula não encontrada" };
  const course = resolveCourseByToken(user.id, (await params).curso);
  return { title: course ? `Aulas de ${course.title}` : "Aula não encontrada" };
}

export default async function CursoPage({ params }: { params: Params }) {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const limit = await checkMaterialRateLimit(user.id);
  if (!limit.allowed) {
    return <RateLimitNotice retryAfterSeconds={limit.retryAfterSeconds} />;
  }

  const course = resolveCourseByToken(user.id, (await params).curso);
  if (!course) notFound();

  const currentCoursePath = coursePath(user.id, course.slug);

  const institution = findInstitution(course.institution);
  const area = findArea(course.area);
  const lists = listsOf(course.slug);
  const cards = deckOf(course);
  const simulados = simuladosOf(course);
  const finalSimulado = simulados.find((item) => item.slug === "final");
  const [exams, completed, withVideo, dueCounts] = await Promise.all([
    loadExamsOf(course.slug),
    getCompletedLessons(user.id, course.slug),
    lessonsWithVideo(course.slug),
    cards.length > 0
      ? getDueCounts(user.id, [{ slug: course.slug, cards }])
      : Promise.resolve(null),
  ]);
  const deck = dueCounts?.get(course.slug);

  // só conta aulas que ainda existem no curso
  const doneCount = course.lessons.filter((lesson) => completed.has(lesson.slug)).length;
  const percent = course.lessons.length
    ? Math.round((doneCount / course.lessons.length) * 100)
    : 0;
  let number = 0;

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
        <p className="mt-1 text-sm text-ink-500">{course.summary}</p>
      </div>

      <CourseTabs
        basePath={currentCoursePath}
        active="aulas"
        examCount={exams.length}
        listCount={lists.length}
      />

      <OfflineDownload
        courseSlug={course.slug}
        urls={[
          currentCoursePath,
          `${currentCoursePath}/vespera`,
          ...course.lessons.map((lesson) => lessonPath(user.id, course.slug, lesson.slug)),
          ...(exams.length > 0
            ? [
                examsPath(user.id, course.slug),
                ...exams.map((exam) => examPath(user.id, course.slug, exam.slug)),
              ]
            : []),
        ]}
      />

      <div>
        <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide">
          <span className="text-ink-500">Progresso</span>
          <span className="flex items-center gap-1 text-emerald-700">
            <CheckIcon className="size-3.5" />
            {percent}% feito
          </span>
        </div>
        <div
          className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink-100"
          role="progressbar"
          aria-label="Aulas feitas"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
        >
          <div
            className="h-full rounded-full bg-emerald-500 transition-[width]"
            style={{ width: `${percent}%` }}
          />
        </div>
        <p className="mt-1.5 text-xs text-ink-400">
          {doneCount} de {course.lessons.length}{" "}
          {course.lessons.length === 1 ? "aula feita" : "aulas feitas"}. Marque cada
          aula no fim dela.
        </p>
      </div>

      {cards.length > 0 ? (
        <FlashcardsCta
          href={flashcardsCoursePath(user.id, course.slug)}
          title={`Flashcards de ${course.title}`}
          text={`${cards.length} cartões com as fórmulas e exemplos destas aulas.`}
          due={deck?.due ?? 0}
          action={deck && deck.due > 0 ? "Revisar agora" : "Estudar cartões"}
          compact
        />
      ) : null}

      <div className="space-y-5">
        {course.modules.map((module, moduleIndex) => {
          const blockSimulado = simulados.find(
            (item) => item.slug === `bloco-${moduleIndex + 1}`,
          );
          return (
          <section key={module.title || "aulas"}>
            {module.title ? (
              <h2 className="mb-1 flex items-center gap-3 overflow-hidden rounded-lg bg-brand-600 pr-4 text-sm font-bold uppercase tracking-wide text-white">
                <span
                  aria-hidden
                  className="grid h-10 min-w-12 place-items-center bg-brand-700 px-2 font-serif text-lg normal-case italic"
                >
                  {module.symbol ?? area?.symbol ?? "•"}
                </span>
                {module.title}
              </h2>
            ) : null}

            <ol>
              {module.lessons.map((lesson) => {
                number += 1;
                const done = completed.has(lesson.slug);
                const href = lessonPath(user.id, course.slug, lesson.slug);
                return (
                  <li key={lesson.slug}>
                    {/* abre os tópicos para escolher por onde começar; funciona sem JavaScript */}
                    <details className="group/aula rounded-lg open:bg-ink-50" suppressHydrationWarning>
                      <summary className="flex cursor-pointer list-none items-center gap-3 rounded-lg px-3 py-2.5 text-sm hover:bg-ink-50 [&::-webkit-details-marker]:hidden">
                        <CheckIcon
                          className={cn(
                            "size-4 shrink-0",
                            done ? "text-emerald-500" : "text-ink-300",
                          )}
                        />
                        <span
                          className={cn(
                            "flex-1",
                            done ? "text-ink-800" : "text-ink-600",
                          )}
                        >
                          {number}. {lesson.title}
                          <span className="sr-only">{done ? " (feita)" : ""}</span>
                        </span>
                        {withVideo.has(lesson.slug) ? (
                          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-brand-50 px-2 py-0.5 text-xs font-medium text-link-700">
                            <PlayIcon className="size-3" />
                            Vídeo
                          </span>
                        ) : null}
                        <ChevronIcon />
                      </summary>

                      <div className="pb-3 pl-10 pr-3">
                        <p className="text-xs text-ink-400">{lesson.summary}</p>
                        <ol className="mt-2 space-y-0.5 text-sm">
                          {lesson.sections.map((section, position) => (
                            <li key={section.id}>
                              <Link
                                href={`${href}#${section.id}`}
                                prefetch={false}
                                className="block rounded-md px-2 py-1.5 text-ink-600 hover:bg-surface hover:text-link-700"
                              >
                                {number}.{position + 1} {section.title}
                              </Link>
                            </li>
                          ))}
                          <li>
                            <Link
                              href={`${href}#exercicios`}
                              prefetch={false}
                              className="block rounded-md px-2 py-1.5 text-ink-600 hover:bg-surface hover:text-link-700"
                            >
                              Exercícios{" "}
                              <span className="text-xs text-ink-400">
                                ({countExercises(lesson)}, do aquecimento ao desafio)
                              </span>
                            </Link>
                          </li>
                        </ol>
                        <Link
                          href={href}
                          prefetch={false}
                          className="mt-2 inline-block px-2 text-xs font-semibold text-link-700 hover:underline"
                        >
                          {done ? "Rever a aula do início →" : "Começar do início →"}
                        </Link>
                      </div>
                    </details>
                  </li>
                );
              })}
            </ol>
            {blockSimulado ? (
              <SimuladoLink
                href={simuladoPath(user.id, course.slug, blockSimulado.slug)}
                simulado={blockSimulado}
                label="Simulado do bloco"
              />
            ) : null}
          </section>
          );
        })}
      </div>

      {finalSimulado ? (
        <SimuladoLink
          href={simuladoPath(user.id, course.slug, finalSimulado.slug)}
          simulado={finalSimulado}
          label="Simulado final"
          strong
        />
      ) : null}
    </div>
  );
}

function SimuladoLink({
  href,
  simulado,
  label,
  strong = false,
}: {
  href: string;
  simulado: Simulado;
  label: string;
  strong?: boolean;
}) {
  return (
    <Link
      href={href}
      prefetch={false}
      className={cn(
        "mt-2 flex items-center gap-3 rounded-xl px-4 py-3 text-sm ring-1 ring-inset transition-colors",
        strong
          ? "bg-brand-600 text-white ring-brand-600 hover:bg-brand-700"
          : "bg-brand-50 text-ink-800 ring-brand-100 hover:bg-brand-100",
      )}
    >
      <span aria-hidden className="text-lg">
        ⏱
      </span>
      <span className="flex-1">
        <span className="block font-semibold">{label}</span>
        <span className={cn("text-xs", strong ? "text-white/80" : "text-ink-500")}>
          {simulado.questions.length} questões · {simulado.minutes} min · cai {simulado.scope}
        </span>
      </span>
      <span aria-hidden className="font-semibold">
        →
      </span>
    </Link>
  );
}

function PlayIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l10.93-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z" />
    </svg>
  );
}
