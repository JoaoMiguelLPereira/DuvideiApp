import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { MathText } from "@/components/math-text";
import { RateLimitNotice } from "@/components/rate-limit-notice";
import {
  flashcardsCoursePath,
  resolveFlashcardDeckByToken,
  resolveFlashcardLessonByToken,
} from "@/lib/content-paths";
import { checkMaterialRateLimit } from "@/lib/material-guard";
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
  const user = await getCurrentUser();
  if (!user) return { title: "Baralho não encontrado" };
  const deck = resolveFlashcardDeckByToken(user.id, (await params).curso);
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

  const limit = await checkMaterialRateLimit(user.id);
  if (!limit.allowed) {
    return (
      <RateLimitNotice
        retryAfterSeconds={limit.retryAfterSeconds}
        backHref="/flashcards"
        backLabel="Voltar para flashcards"
      />
    );
  }

  const { curso } = await params;
  const { aula } = await searchParams;
  const deck = resolveFlashcardDeckByToken(user.id, curso);
  if (!deck) notFound();

  const lessonToken = typeof aula === "string" ? aula : null;
  const lesson = lessonToken
    ? resolveFlashcardLessonByToken(user.id, deck.course, lessonToken)
    : undefined;
  if (lessonToken && !lesson) notFound();

  const queue =
    (await getStudyQueue(user.id, deck.course.slug, lesson?.slug ?? null)) ?? [];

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
      courseToken={curso}
      deckHref={flashcardsCoursePath(user.id, deck.course.slug)}
      title={lesson ? lesson.title : deck.course.title}
      cards={cards}
    />
  );
}
