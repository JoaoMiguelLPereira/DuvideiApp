import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { CourseTabs } from "@/components/course-tabs";
import { RateLimitNotice } from "@/components/rate-limit-notice";
import { findArea, findInstitution } from "@/content/aulas";
import { listsOf } from "@/content/listas";
import { loadExamsOf } from "@/content/provas/loader";
import { EXAM_SOURCES, type Exam } from "@/content/provas/utils";
import {
  coursePath,
  examPath,
  resolveCourseByToken,
} from "@/lib/content-paths";
import { checkMaterialRateLimit } from "@/lib/material-guard";
import { getCurrentUser } from "@/lib/session";

type Params = Promise<{ curso: string }>;

/** Nome por extenso no cabeçalho do grupo, quando a sigla não diz tudo. */
const TITLE_NAMES: Record<string, string> = { PF: "PF · Prova final" };

/** P1, P2, P3... em ordem numérica; o resto (PF etc.) vem depois. */
function titleOrder(title: string): number {
  const number = /^P(\d+)$/i.exec(title)?.[1];
  return number ? Number(number) : 1000;
}

/**
 * Nome da prova na lista: o semestre. Se o mesmo grupo tiver duas provas do
 * mesmo semestre (turmas diferentes), a descrição diferencia.
 */
function examLabel(exam: Exam, group: Exam[]): string {
  const twins = group.filter((other) => other.semester === exam.semester);
  return twins.length > 1 ? `${exam.semester} · ${exam.details}` : exam.semester;
}

function DocumentIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-4 shrink-0 text-ink-500"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5" />
      <path d="M9 13h6M9 17h6" />
    </svg>
  );
}

/** seta que aponta para cima com o grupo aberto e para baixo fechado */
function ChevronIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-4 shrink-0 text-ink-400 transition-transform group-open:rotate-180"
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
  if (!user) return { title: "Curso não encontrado" };
  const course = resolveCourseByToken(user.id, (await params).curso);
  return {
    title: course ? `Provas anteriores de ${course.title}` : "Curso não encontrado",
  };
}

export default async function ProvasPage({ params }: { params: Params }) {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const limit = await checkMaterialRateLimit(user.id);
  if (!limit.allowed) {
    return <RateLimitNotice retryAfterSeconds={limit.retryAfterSeconds} />;
  }

  const course = resolveCourseByToken(user.id, (await params).curso);
  const exams = course ? await loadExamsOf(course.slug) : [];
  if (!course || exams.length === 0) notFound();

  const institution = findInstitution(course.institution);
  const area = findArea(course.area);
  const source = EXAM_SOURCES[course.slug];

  // agrupadas por prova (P1, P2, P3, depois PF e outras), e dentro de cada
  // uma, do semestre mais novo para o mais antigo
  const titles = [...new Set(exams.map((exam) => exam.title))].sort(
    (a, b) => titleOrder(a) - titleOrder(b) || a.localeCompare(b),
  );
  const groups = titles.map((title) => ({
    title,
    exams: exams
      .filter((exam) => exam.title === title)
      .sort((a, b) => b.semester.localeCompare(a.semester, "pt-BR", { numeric: true })),
  }));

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
          Provas que já caíram, com a resolução escondida em cada questão.
          Tente antes de olhar!
        </p>
      </div>

      <CourseTabs
        basePath={coursePath(user.id, course.slug)}
        active="provas"
        examCount={exams.length}
        listCount={listsOf(course.slug).length}
      />

      <div className="space-y-3">
        {groups.map((group) => (
          // abre e fecha sem JavaScript; dá para mexer antes de o React carregar
          <details
            key={group.title}
            open
            suppressHydrationWarning
            className="group overflow-hidden rounded-xl border border-ink-200 bg-surface"
          >
            <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 text-sm font-semibold text-ink-800 hover:bg-ink-50 [&::-webkit-details-marker]:hidden">
              <DocumentIcon />
              <h2 className="flex-1">{TITLE_NAMES[group.title] ?? group.title}</h2>
              <span className="text-xs font-normal text-ink-400">
                {group.exams.length}
              </span>
              <ChevronIcon />
            </summary>

            <ul className="border-t border-ink-100 py-1">
              {group.exams.map((exam) => (
                <li key={exam.slug}>
                  <Link
                    href={examPath(user.id, course.slug, exam.slug)}
                    prefetch={false}
                    title={`${exam.questions.length} questões · ${exam.details}`}
                    className="block px-4 py-2.5 pl-10 text-sm text-ink-600 hover:bg-ink-50 hover:text-ink-900"
                  >
                    {examLabel(exam, group.exams)}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>

      {source ? (
        <p className="text-xs text-ink-400">
          Enunciados das provas publicadas pelo{" "}
          <a
            href={source.url}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-link-700 hover:underline"
          >
            {source.label}
          </a>
          . As resoluções são do Fokar.
        </p>
      ) : null}
    </div>
  );
}
