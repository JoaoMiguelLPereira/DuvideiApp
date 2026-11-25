import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { Card, CardContent } from "@/components/ui/card";
import { countExercises, courses } from "@/content/aulas";
import { getCurrentUser } from "@/lib/session";

export const metadata: Metadata = { title: "Aulas" };

export default async function AulasPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  return (
    <>
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-ink-900">
          Aulas
        </h1>
        <p className="mt-1 text-sm text-ink-500">
          Escolha a matéria: a explicação vem primeiro, e os exercícios depois,
          do mais fácil ao mais difícil.
        </p>
      </div>

      <ul className="space-y-4">
        {courses.map((course) => (
          <li key={course.slug}>
            <Link href={`/aulas/${course.slug}`} className="block">
              <Card className="transition-shadow hover:shadow-md">
                <CardContent className="flex items-center gap-4">
                  <span
                    aria-hidden
                    className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-600 text-xl font-semibold text-white"
                  >
                    ∫
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-base font-semibold text-ink-900">
                      {course.title}
                    </h2>
                    <p className="text-sm text-ink-500">{course.summary}</p>
                    <p className="mt-1 text-xs text-ink-400">
                      {course.lessons.length} aulas ·{" "}
                      {course.lessons.reduce(
                        (total, lesson) => total + countExercises(lesson),
                        0,
                      )}{" "}
                      exercícios
                    </p>
                  </div>
                  <span aria-hidden className="text-ink-400">
                    →
                  </span>
                </CardContent>
              </Card>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
