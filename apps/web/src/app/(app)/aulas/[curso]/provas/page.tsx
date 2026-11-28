import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { CourseTabs } from "@/components/course-tabs";
import { Card, CardContent } from "@/components/ui/card";
import { findArea, findCourse, findInstitution } from "@/content/aulas";
import { EXAM_SOURCES, examsOf } from "@/content/provas";
import { getCurrentUser } from "@/lib/session";

type Params = Promise<{ curso: string }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const course = findCourse((await params).curso);
  return {
    title: course ? `Provas anteriores de ${course.title}` : "Curso não encontrado",
  };
}

export default async function ProvasPage({ params }: { params: Params }) {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const course = findCourse((await params).curso);
  const exams = course ? examsOf(course.slug) : [];
  if (!course || exams.length === 0) notFound();

  const institution = findInstitution(course.institution);
  const area = findArea(course.area);
  const source = EXAM_SOURCES[course.slug];

  // agrupadas por semestre, na ordem em que estão no conteúdo
  const semesters = [...new Set(exams.map((exam) => exam.semester))];

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <Link
          href={`/aulas?area=${course.area}&versao=${institution?.slug ?? "geral"}`}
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

      <CourseTabs courseSlug={course.slug} active="provas" examCount={exams.length} />

      {semesters.map((semester) => (
        <section key={semester} className="space-y-3">
          <h2 className="rounded-xl bg-brand-600 px-4 py-2 text-sm font-bold uppercase tracking-wide text-white">
            {semester}
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {exams
              .filter((exam) => exam.semester === semester)
              .map((exam) => (
                <li key={exam.slug}>
                  <Link href={`/aulas/${course.slug}/provas/${exam.slug}`} className="block h-full">
                    <Card className="h-full transition-shadow hover:shadow-md">
                      <CardContent className="flex items-center gap-4">
                        <span
                          aria-hidden
                          className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-sm font-bold text-link-700"
                        >
                          {exam.title}
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-semibold text-ink-900">
                            {exam.title} {exam.semester}
                          </h3>
                          <p className="text-xs text-ink-400">
                            {exam.questions.length} questões · {exam.details}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ))}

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
