import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { MathText } from "@/components/math-text";
import { RateLimitNotice } from "@/components/rate-limit-notice";
import { SimuladoRunner, type SimuladoItem } from "@/components/simulado-runner";
import { Solution } from "@/components/solution";
import { findInstitution } from "@/content/aulas";
import { LEVELS } from "@/content/aulas/types";
import {
  coursePath,
  resolveCourseByToken,
  resolveSimuladoByToken,
} from "@/lib/content-paths";
import { checkMaterialRateLimit } from "@/lib/material-guard";
import { getCurrentUser } from "@/lib/session";

type Params = Promise<{ curso: string; simulado: string }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const user = await getCurrentUser();
  const { curso, simulado } = await params;
  const course = user ? resolveCourseByToken(user.id, curso) : undefined;
  const found = user && course ? resolveSimuladoByToken(user.id, course, simulado) : undefined;
  return { title: found ? found.title : "Simulado não encontrado" };
}

export default async function SimuladoPage({ params }: { params: Params }) {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const limit = await checkMaterialRateLimit(user.id);
  if (!limit.allowed) {
    return <RateLimitNotice retryAfterSeconds={limit.retryAfterSeconds} />;
  }

  const { curso, simulado: token } = await params;
  const course = resolveCourseByToken(user.id, curso);
  const simulado = course ? resolveSimuladoByToken(user.id, course, token) : undefined;
  if (!course || !simulado) notFound();

  const institution = findInstitution(course.institution);

  const items: SimuladoItem[] = simulado.questions.map(({ exercise, lesson, level }) => ({
    label: lesson,
    level: LEVELS[level].title,
    levelIndex: level,
    statement: <MathText>{exercise.statement}</MathText>,
    solution: (
      <Solution
        steps={exercise.steps}
        answer={exercise.answer}
        understand={exercise.understand}
        pitfalls={exercise.pitfalls}
        takeaway={exercise.takeaway}
      />
    ),
  }));

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <Link
          href={coursePath(user.id, course.slug)}
          className="text-sm font-medium text-link-700 hover:underline"
        >
          ← Aulas de {course.title}
        </Link>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-ink-900">
          {simulado.title}
          {institution ? (
            <span className="ml-2 align-middle text-sm font-medium text-ink-400">
              {institution.short}
            </span>
          ) : null}
        </h1>
        <p className="mt-1 text-sm text-ink-500">
          Cai: {simulado.scope}. {simulado.questions.length} questões, {simulado.minutes} minutos.
        </p>
      </div>

      <SimuladoRunner
        storageKey={`simulado:${course.slug}:${simulado.slug}`}
        minutes={simulado.minutes}
        items={items}
      />
    </div>
  );
}
