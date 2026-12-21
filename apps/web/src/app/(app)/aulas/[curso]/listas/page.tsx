import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { CourseTabs } from "@/components/course-tabs";
import { findArea, findInstitution } from "@/content/aulas";
import { listsOf } from "@/content/listas";
import { loadExamsOf } from "@/content/provas/loader";
import { coursePath, resolveCourseByToken } from "@/lib/content-paths";
import { getCurrentUser } from "@/lib/session";

type Params = Promise<{ curso: string }>;

function ListIcon() {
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
      <path d="M9 6h11M9 12h11M9 18h11" />
      <path d="M4 6h.01M4 12h.01M4 18h.01" />
    </svg>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const user = await getCurrentUser();
  const course = user ? resolveCourseByToken(user.id, (await params).curso) : undefined;
  return {
    title: course ? `Listas de ${course.title}` : "Curso não encontrado",
  };
}

export default async function ListasPage({ params }: { params: Params }) {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const course = resolveCourseByToken(user.id, (await params).curso);
  const lists = course ? listsOf(course.slug) : [];
  if (!course || lists.length === 0) notFound();

  const institution = findInstitution(course.institution);
  const area = findArea(course.area);
  const basePath = coursePath(user.id, course.slug);
  const exams = await loadExamsOf(course.slug);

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
          Listas de exercícios do curso, com a resolução escondida em cada
          questão. Tente antes de olhar!
        </p>
      </div>

      <CourseTabs
        basePath={basePath}
        active="listas"
        examCount={exams.length}
        listCount={lists.length}
      />

      <ul className="divide-y divide-ink-100 overflow-hidden rounded-xl border border-ink-200 bg-surface">
        {lists.map((list) => (
          <li key={list.slug}>
            <Link
              href={`${basePath}/listas/${list.slug}`}
              prefetch={false}
              className="flex items-center gap-3 px-4 py-3 hover:bg-ink-50"
            >
              <ListIcon />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-ink-800">
                  {list.title}
                </span>
                {list.summary ? (
                  <span className="block text-xs text-ink-500">{list.summary}</span>
                ) : null}
              </span>
              <span className="text-xs text-ink-400">
                {list.questions.length} questões
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
