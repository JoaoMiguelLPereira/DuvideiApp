import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { CourseTabs } from "@/components/course-tabs";
import { Card, CardContent } from "@/components/ui/card";
import {
  countExercises,
  findArea,
  findCourse,
  findInstitution,
} from "@/content/aulas";
import { examsOf } from "@/content/provas";
import { getCurrentUser } from "@/lib/session";

type Params = Promise<{ curso: string }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const course = findCourse((await params).curso);
  return { title: course ? `Aulas de ${course.title}` : "Aula não encontrada" };
}

export default async function CursoPage({ params }: { params: Params }) {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const course = findCourse((await params).curso);
  if (!course) notFound();

  const institution = findInstitution(course.institution);
  const area = findArea(course.area);
  const exams = examsOf(course.slug);
  let number = 0;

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
        <p className="mt-1 text-sm text-ink-500">{course.summary}</p>
      </div>

      {exams.length > 0 ? (
        <CourseTabs courseSlug={course.slug} active="aulas" examCount={exams.length} />
      ) : null}

      {course.modules.map((module) => (
        <section key={module.title || "aulas"} className="space-y-3">
          {module.title ? (
            <h2 className="rounded-xl bg-brand-600 px-4 py-2 text-sm font-bold uppercase tracking-wide text-white">
              {module.title}
            </h2>
          ) : null}
          <ol className="space-y-3">
            {module.lessons.map((lesson) => {
              number += 1;
              return (
                <li key={lesson.slug}>
                  <Link
                    href={`/aulas/${course.slug}/${lesson.slug}`}
                    className="block"
                  >
                    <Card className="transition-shadow hover:shadow-md">
                      <CardContent className="flex gap-4">
                        <span
                          aria-hidden
                          className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-50 text-sm font-semibold text-link-700"
                        >
                          {number}
                        </span>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-base font-semibold text-ink-900">
                            {lesson.title}
                          </h3>
                          <p className="mt-0.5 text-sm text-ink-500">
                            {lesson.summary}
                          </p>
                          <p className="mt-1 text-xs text-ink-400">
                            {lesson.sections.length} partes ·{" "}
                            {countExercises(lesson)} exercícios
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </div>
  );
}
