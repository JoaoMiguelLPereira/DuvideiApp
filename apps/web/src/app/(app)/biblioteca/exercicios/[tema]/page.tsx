import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { MathText } from "@/components/math-text";
import { Reveal, Solution } from "@/components/solution";
import { Badge, type BadgeVariant } from "@/components/ui/badge";
import { buttonClass } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { calculo1, findTopic, type ExerciseLevel } from "@/content/calculo-1";
import { getCurrentUser } from "@/lib/session";

type Params = Promise<{ tema: string }>;

const levelVariant: Record<ExerciseLevel, BadgeVariant> = {
  fácil: "success",
  médio: "warning",
  difícil: "danger",
};

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const topic = findTopic((await params).tema);
  return {
    title: topic ? `${topic.title} · Cálculo 1` : "Tema não encontrado",
  };
}

export default async function TemaPage({ params }: { params: Params }) {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const topic = findTopic((await params).tema);
  if (!topic) notFound();

  const index = calculo1.indexOf(topic);
  const previous = calculo1[index - 1];
  const next = calculo1[index + 1];

  return (
    <>
      <div>
        <Link
          href="/biblioteca/exercicios"
          className="text-sm font-medium text-link-700 hover:underline"
        >
          ← Cálculo 1 resolvido
        </Link>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-ink-900">
          {topic.title}
        </h1>
        <p className="mt-1 text-sm text-ink-500">{topic.summary}</p>
      </div>

      {topic.exercises.map((exercise, position) => (
        <Card key={position} id={`questao-${position + 1}`} className="scroll-mt-20">
          <CardContent>
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-sm font-semibold text-ink-900">
                Questão {position + 1}
              </h2>
              <Badge variant={levelVariant[exercise.level]}>
                {exercise.level}
              </Badge>
            </div>

            <div className="mt-3 overflow-x-auto overflow-y-hidden py-1 text-base leading-relaxed text-ink-800">
              <MathText>{exercise.statement}</MathText>
            </div>

            <Reveal show="Ver resolução" hide="Esconder resolução">
              <Solution steps={exercise.steps} answer={exercise.answer} />
            </Reveal>
          </CardContent>
        </Card>
      ))}

      <nav className="flex flex-wrap justify-between gap-2" aria-label="Temas">
        {previous ? (
          <Link
            href={`/biblioteca/exercicios/${previous.slug}`}
            className={buttonClass("secondary", "sm")}
          >
            ← {previous.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/biblioteca/exercicios/${next.slug}`}
            className={buttonClass("secondary", "sm")}
          >
            {next.title} →
          </Link>
        ) : null}
      </nav>
    </>
  );
}
