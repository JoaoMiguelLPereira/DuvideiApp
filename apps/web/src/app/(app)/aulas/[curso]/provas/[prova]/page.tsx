import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { ExamQuestions } from "@/components/exam-questions";
import { RateLimitNotice } from "@/components/rate-limit-notice";
import { findInstitution } from "@/content/aulas";
import { EXAM_SOURCES } from "@/content/provas/utils";
import {
  examsPath,
  resolveCourseByToken,
  resolveExamByToken,
} from "@/lib/content-paths";
import { checkMaterialRateLimit } from "@/lib/material-guard";
import { getCurrentUser } from "@/lib/session";
import { isPremium } from "@/server/premium";

type Params = Promise<{ curso: string; prova: string }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const user = await getCurrentUser();
  if (!user) return { title: "Prova não encontrada" };
  const { curso, prova } = await params;
  const course = resolveCourseByToken(user.id, curso);
  const exam = course ? await resolveExamByToken(user.id, course.slug, prova) : undefined;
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

  const limit = await checkMaterialRateLimit(user.id);
  if (!limit.allowed) {
    return <RateLimitNotice retryAfterSeconds={limit.retryAfterSeconds} />;
  }

  const { curso, prova } = await params;
  const course = resolveCourseByToken(user.id, curso);
  const exam = course ? await resolveExamByToken(user.id, course.slug, prova) : undefined;
  if (!course || !exam) notFound();

  const institution = findInstitution(course.institution);
  const source = EXAM_SOURCES[course.slug];

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <Link
          href={examsPath(user.id, course.slug)}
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
          {exam.details} · {exam.questions.length} questões.
          {exam.source ? (
            <>
              {" "}
              <a
                href={exam.source}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-link-700 hover:underline"
              >
                Ver a prova original (PDF)
              </a>
            </>
          ) : null}
        </p>
      </div>

      <ExamQuestions
        questions={exam.questions}
        idPrefix={exam.slug}
        locked={!(await isPremium(user.id))}
      />

      {!exam.source ? (
        <p className="text-xs text-ink-400">
          Enunciado transcrito da prova. A resolução é do Fokar.
        </p>
      ) : source ? (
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
