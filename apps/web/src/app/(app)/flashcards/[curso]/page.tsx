import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { RateLimitNotice } from "@/components/rate-limit-notice";
import { buttonClass } from "@/components/ui/button";
import { findInstitution } from "@/content/aulas";
import {
  flashcardsCoursePath,
  flashcardsLessonToken,
  resolveFlashcardDeckByToken,
} from "@/lib/content-paths";
import { checkMaterialRateLimit } from "@/lib/material-guard";
import { getCurrentUser } from "@/lib/session";
import { cn } from "@/lib/utils";
import { getDeckOverview, NEW_CARDS_PER_SESSION } from "@/server/flashcards";

type Params = Promise<{ curso: string }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const user = await getCurrentUser();
  if (!user) return { title: "Baralho não encontrado" };
  const deck = resolveFlashcardDeckByToken(user.id, (await params).curso);
  return {
    title: deck ? `Flashcards de ${deck.course.title}` : "Baralho não encontrado",
  };
}

export default async function FlashcardDeckPage({ params }: { params: Params }) {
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

  const resolved = resolveFlashcardDeckByToken(user.id, (await params).curso);
  if (!resolved) notFound();

  const deck = await getDeckOverview(user.id, resolved.course.slug);
  if (!deck) notFound();

  const { course } = deck;
  const institution = findInstitution(course.institution);
  const seen = deck.total - deck.fresh;
  const percent = deck.total ? Math.round((seen / deck.total) * 100) : 0;
  const canStudy = deck.due > 0 || deck.fresh > 0;
  const base = `${flashcardsCoursePath(user.id, course.slug)}/estudar`;

  const stats = [
    { label: "Para revisar", value: deck.due, strong: deck.due > 0 },
    { label: "Novos", value: deck.fresh, strong: false },
    { label: "Em dia", value: deck.learning, strong: false },
  ];

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <Link
          href={`/flashcards?versao=${institution?.slug ?? "geral"}`}
          prefetch={false}
          className="text-sm font-medium text-link-700 hover:underline"
        >
          ← Flashcards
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
          {deck.total} cartões tirados das aulas: as fórmulas e os exemplos
          resolvidos.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
        {stats.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl bg-surface p-3 ring-1 ring-ink-200/70 sm:p-4"
          >
            <p className="text-[11px] font-medium uppercase tracking-wide text-ink-400 sm:text-xs">
              {item.label}
            </p>
            <p
              className={cn(
                "mt-1 text-xl font-semibold tabular-nums sm:text-2xl",
                item.strong ? "text-link-700" : "text-ink-900",
              )}
            >
              {item.value}
            </p>
          </div>
        ))}
      </div>

      <div>
        <div
          className="h-1.5 overflow-hidden rounded-full bg-ink-100"
          role="progressbar"
          aria-label="Cartões já vistos"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
        >
          <div
            className="h-full rounded-full bg-emerald-500"
            style={{ width: `${percent}%` }}
          />
        </div>
        <p className="mt-1.5 text-xs text-ink-400">
          {seen} de {deck.total} cartões já vistos.
        </p>
      </div>

      {canStudy ? (
        <Link
          href={base}
          prefetch={false}
          className={buttonClass("primary", "lg", "w-full justify-center")}
        >
          {deck.due > 0
            ? `Estudar agora: ${deck.due} para revisar${deck.fresh > 0 ? " e novos" : ""}`
            : `Começar: ${Math.min(deck.fresh, NEW_CARDS_PER_SESSION)} cartões novos`}
        </Link>
      ) : (
        <p className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          Tudo em dia por hoje. Os cartões voltam quando for hora de revisar.
        </p>
      )}

      <section>
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-ink-500">
          Por aula
        </h2>
        <ol className="divide-y divide-ink-100 rounded-2xl bg-surface ring-1 ring-ink-200/70">
          {deck.lessons.map((lesson) => {
            const has = lesson.due > 0 || lesson.fresh > 0;
            return (
              <li key={lesson.slug} className="flex items-center gap-3 px-4 py-3">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-ink-800">
                    {lesson.title}
                  </p>
                  <p className="text-xs text-ink-400">
                    {lesson.total} cartões
                    {lesson.due > 0 ? (
                      <span className="font-semibold text-link-700">
                        {" "}
                        · {lesson.due} para revisar
                      </span>
                    ) : null}
                    {lesson.fresh > 0 ? ` · ${lesson.fresh} novos` : ""}
                  </p>
                </div>
                {has ? (
                  <Link
                    href={`${base}?aula=${flashcardsLessonToken(user.id, course.slug, lesson.slug)}`}
                    prefetch={false}
                    className={buttonClass("secondary", "xs")}
                  >
                    Estudar
                  </Link>
                ) : (
                  <span className="text-xs font-medium text-emerald-700">
                    Em dia
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
