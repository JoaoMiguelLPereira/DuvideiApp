import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { MathText } from "@/components/math-text";
import { findDeck } from "@/content/flashcards";
import { getCurrentUser } from "@/lib/session";
import { getStudyQueue } from "@/server/flashcards";

import { StudySession, type SessionCard } from "./study-session";

type Params = Promise<{ curso: string }>;
type SearchParams = Promise<{ aula?: string | string[] }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const deck = findDeck((await params).curso);
  return { title: deck ? `Estudar ${deck.course.title}` : "Baralho não encontrado" };
}

export default async function EstudarPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: SearchParams;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const { curso } = await params;
  const { aula } = await searchParams;
  const deck = findDeck(curso);
  if (!deck) notFound();

  const lessonSlug = typeof aula === "string" ? aula : null;
  const lesson = lessonSlug
    ? deck.course.lessons.find((item) => item.slug === lessonSlug)
    : undefined;
  if (lessonSlug && !lesson) notFound();

  const queue = (await getStudyQueue(user.id, curso, lessonSlug)) ?? [];

  // as fórmulas são desenhadas aqui no servidor; o navegador só vira o cartão
  const cards: SessionCard[] = queue.map((card) => ({
    id: card.id,
    kind: card.kind,
    lessonTitle: card.lessonTitle,
    isNew: card.isNew,
    state: card.state,
    front: <MathText>{card.front}</MathText>,
    back: <MathText>{card.back}</MathText>,
    steps: card.steps?.map((step, index) => (
      <MathText key={index}>{step}</MathText>
    )),
  }));

  return (
    <StudySession
      courseSlug={curso}
      title={lesson ? lesson.title : deck.course.title}
      cards={cards}
    />
  );
}
