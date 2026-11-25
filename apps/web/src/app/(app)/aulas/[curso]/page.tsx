import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { Card, CardContent } from "@/components/ui/card";
import { countExercises, findCourse } from "@/content/aulas";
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

  return (
    <>
      <div>
        <Link
          href="/aulas"
          className="text-sm font-medium text-link-700 hover:underline"
        >
          ← Aulas
        </Link>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-ink-900">
          {course.title}
        </h1>
        <p className="mt-1 text-sm text-ink-500">{course.summary}</p>
      </div>

      <ol className="space-y-4">
        {course.lessons.map((lesson, index) => (
          <li key={lesson.slug}>
            <Link href={`/aulas/${course.slug}/${lesson.slug}`} className="block">
              <Card className="transition-shadow hover:shadow-md">
                <CardContent className="flex gap-4">
                  <span
                    aria-hidden
                    className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-50 text-sm font-semibold text-link-700"
                  >
                    {index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-base font-semibold text-ink-900">
                      {lesson.title}
                    </h2>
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
        ))}
      </ol>
    </>
  );
}
