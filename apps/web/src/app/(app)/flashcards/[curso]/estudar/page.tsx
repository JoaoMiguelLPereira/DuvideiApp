import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import Link from "next/link";

import { MathText } from "@/components/math-text";
import { PremiumLock } from "@/components/premium-lock";
import { RateLimitNotice } from "@/components/rate-limit-notice";
import {
  flashcardsCoursePath,
  resolveFlashcardDeckByToken,
  resolveFlashcardLessonByToken,
} from "@/lib/content-paths";
import { checkMaterialRateLimit } from "@/lib/material-guard";
import { getCurrentUser } from "@/lib/session";
import { flashcardsLeftToday, getStudyQueue } from "@/server/flashcards";
import { FREE_FLASHCARDS_PER_DAY } from "@/server/premium";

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

  const deckHref = flashcardsCoursePath(user.id, deck.course.slug);
  const left = await flashcardsLeftToday(user.id);
  if (left === 0) {
    return (
      <div className="mx-auto max-w-xl space-y-4 py-10">
        <PremiumLock title={`Você já usou os ${FREE_FLASHCARDS_PER_DAY} flashcards de hoje`}>
          No plano grátis são {FREE_FLASHCARDS_PER_DAY} cartões por dia. Volte amanhã ou
          assine o premium para estudar sem limite.
        </PremiumLock>
        <p className="text-center">
          <Link href={deckHref} className="text-sm font-medium text-link-700 hover:underline">
            ← Voltar ao baralho
          </Link>
        </p>
      </div>
    );
  }

  const fullQueue =
    (await getStudyQueue(user.id, deck.course.slug, lesson?.slug ?? null)) ?? [];
  // plano grátis: a sessão para no limite do dia
  const queue = left === null ? fullQueue : fullQueue.slice(0, left);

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
      deckHref={deckHref}
      dailyLimit={left === null ? null : FREE_FLASHCARDS_PER_DAY}
      title={lesson ? lesson.title : deck.course.title}
      cards={cards}
    />
  );
}
