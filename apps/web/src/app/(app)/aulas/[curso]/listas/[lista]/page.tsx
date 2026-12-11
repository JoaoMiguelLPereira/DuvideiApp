import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { ExamQuestions } from "@/components/exam-questions";
import { RateLimitNotice } from "@/components/rate-limit-notice";
import { findInstitution } from "@/content/aulas";
import { findList } from "@/content/listas";
import { coursePath, resolveCourseByToken } from "@/lib/content-paths";
import { checkMaterialRateLimit } from "@/lib/material-guard";
import { getCurrentUser } from "@/lib/session";

type Params = Promise<{ curso: string; lista: string }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const user = await getCurrentUser();
  const { curso, lista } = await params;
  const course = user ? resolveCourseByToken(user.id, curso) : undefined;
  const list = course ? findList(course.slug, lista) : undefined;
  return {
    title: course && list ? `${list.title} de ${course.title}` : "Lista não encontrada",
  };
}

export default async function ListaPage({ params }: { params: Params }) {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const limit = await checkMaterialRateLimit(user.id);
  if (!limit.allowed) {
    return <RateLimitNotice retryAfterSeconds={limit.retryAfterSeconds} />;
  }

  const { curso, lista } = await params;
  const course = resolveCourseByToken(user.id, curso);
  const list = course ? findList(course.slug, lista) : undefined;
  if (!course || !list) notFound();

  const institution = findInstitution(course.institution);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <Link
          href={`${coursePath(user.id, course.slug)}/listas`}
          className="text-sm font-medium text-link-700 hover:underline"
        >
          ← Listas de {course.title}
        </Link>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-ink-900">
          {list.title}
          {institution ? (
            <span className="ml-2 align-middle text-sm font-medium text-ink-400">
              {institution.short}
            </span>
          ) : null}
        </h1>
        <p className="mt-1 text-sm text-ink-500">
          {list.summary ? `${list.summary} · ` : ""}
          {list.questions.length} questões.
        </p>
      </div>

      <ExamQuestions
        questions={list.questions}
        idPrefix={`${course.slug}-${list.slug}`}
      />

      <p className="text-xs text-ink-400">
        Enunciados transcritos da lista do curso. As resoluções são do Fokar.
      </p>
    </div>
  );
}
