"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, type ReactNode } from "react";

import {
  describeNextReview,
  FLASHCARD_RATING_LABEL,
  FLASHCARD_RATINGS,
  scheduleFlashcard,
  type FlashcardRating,
  type FlashcardState,
} from "@respondeaki/core";

import { Alert } from "@/components/ui/badge";
import { buttonClass } from "@/components/ui/button";
import { hapticLight, hapticSuccess, hapticWarning } from "@/lib/haptics";
import { cn } from "@/lib/utils";

export type SessionCard = {
  id: string;
  kind: "formula" | "example";
  lessonTitle: string;
  isNew: boolean;
  state: FlashcardState;
  front: ReactNode;
  back: ReactNode;
  steps?: ReactNode[];
};

const RATING_STYLE: Record<FlashcardRating, string> = {
  AGAIN: "bg-red-600 hover:bg-red-700 text-white",
  HARD: "bg-amber-500 hover:bg-amber-600 text-white",
  GOOD: "bg-emerald-600 hover:bg-emerald-700 text-white",
  EASY: "bg-brand-600 hover:bg-brand-700 text-white",
};

/** Teclas: espaço vira; 1 a 4 respondem. */
const KEYS: Record<string, FlashcardRating> = {
  "1": "AGAIN",
  "2": "HARD",
  "3": "GOOD",
  "4": "EASY",
};

export function StudySession({
  courseToken,
  deckHref,
  title,
  cards,
  dailyLimit = null,
}: {
  courseToken: string;
  deckHref: string;
  title: string;
  cards: SessionCard[];
  /** limite de cartões por dia do plano grátis; null = premium, sem limite */
  dailyLimit?: number | null;
}) {
  // quem erra volta para o fim da fila desta sessão
  const [queue, setQueue] = useState(cards);
  const [flipped, setFlipped] = useState(false);
  const [showSteps, setShowSteps] = useState(false);
  const [done, setDone] = useState(0);
  const [right, setRight] = useState(0);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [limitReached, setLimitReached] = useState(false);

  const card = limitReached ? undefined : queue[0];

  const answer = useCallback(
    async (rating: FlashcardRating) => {
      if (!card || saving) return;
      if (rating === "AGAIN") hapticWarning();
      else if (rating === "HARD") hapticLight();
      else hapticSuccess();
      setSaving(true);
      setError(null);
      try {
        const response = await fetch("/api/flashcards/review", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ course: courseToken, cardId: card.id, rating }),
        });
        if (response.status === 429) {
          setError("Muitas respostas seguidas. Aguarde alguns segundos e tente de novo.");
          setSaving(false);
          return;
        }
        if (response.status === 402) {
          setLimitReached(true);
          setSaving(false);
          return;
        }
        if (!response.ok) throw new Error();
      } catch {
        setError("Não consegui salvar a resposta. Confira a internet e tente de novo.");
        setSaving(false);
        return;
      }

      setDone((value) => value + 1);
      if (rating !== "AGAIN") setRight((value) => value + 1);
      setQueue(([current, ...rest]) =>
        rating === "AGAIN"
          ? [
              ...rest,
              {
                ...current,
                isNew: false,
                state: scheduleFlashcard(current.state, "AGAIN"),
              },
            ]
          : rest,
      );
      setFlipped(false);
      setShowSteps(false);
      setSaving(false);
    },
    [card, courseToken, saving],
  );

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.target instanceof HTMLElement && event.target.closest("input,textarea")) {
        return;
      }
      if (event.key === " " || event.key === "Enter") {
        event.preventDefault();
        setFlipped(true);
      } else if (flipped && KEYS[event.key]) {
        void answer(KEYS[event.key]);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [answer, flipped]);

  if (!card) {
    return (
      <div className="mx-auto max-w-xl space-y-4 py-10 text-center">
        <p className="text-4xl" aria-hidden>
          ✓
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-ink-900">
          {done > 0 ? "Sessão concluída" : "Nada para revisar agora"}
        </h1>
        <p className="text-sm text-ink-500">
          {done > 0
            ? `Você respondeu ${done} ${done === 1 ? "cartão" : "cartões"} e lembrou de ${right}. Os que você acertou voltam daqui a alguns dias.`
            : "Os cartões voltam quando for hora de revisar."}
        </p>
        {dailyLimit !== null && (limitReached || cards.length >= 1) ? (
          <p className="rounded-xl bg-amber-500/10 px-4 py-3 text-sm text-ink-700 ring-1 ring-inset ring-amber-500/30">
            {limitReached ? "Acabaram os flashcards de hoje. " : ""}
            O plano grátis tem {dailyLimit} flashcards por dia.{" "}
            <Link href="/premium" className="font-semibold underline">
              Com o premium é sem limite.
            </Link>
          </p>
        ) : null}
        <Link href={deckHref} className={buttonClass("primary", "md")}>
          Voltar ao baralho
        </Link>
      </div>
    );
  }

  const total = done + queue.length;

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <div className="flex items-center justify-between gap-3">
        <Link href={deckHref} className="text-sm font-medium text-link-700 hover:underline">
          ← Sair
        </Link>
        <p className="truncate text-sm text-ink-500">{title}</p>
        <p className="shrink-0 text-sm font-medium tabular-nums text-ink-700">
          {done + 1}/{total}
        </p>
      </div>
      <div className="h-1 overflow-hidden rounded-full bg-ink-100">
        <div
          className="h-full rounded-full bg-brand-500 transition-[width]"
          style={{ width: `${(done / total) * 100}%` }}
        />
      </div>

      {error ? <Alert tone="error">{error}</Alert> : null}

      <article className="rounded-3xl bg-surface p-5 shadow-sm ring-1 ring-ink-200/70 sm:p-8">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
          <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-link-700">
            {card.kind === "formula" ? "Fórmula" : "Exemplo"}
          </span>
          {card.isNew ? (
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-emerald-700">
              Novo
            </span>
          ) : null}
        </div>

        <p className="mt-4 text-sm text-ink-500">
          Aula: <span className="font-medium text-ink-700">{card.lessonTitle}</span>
        </p>
        <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-ink-400">
          {card.kind === "formula" ? "Lembre a fórmula" : "Resolva e confira"}
        </p>
        <div
          className={cn(
            "mt-1 overflow-x-auto overflow-y-hidden py-1 leading-relaxed text-ink-900",
            card.kind === "formula" ? "text-xl font-semibold" : "text-lg",
          )}
        >
          {card.front}
        </div>

        {flipped ? (
          <div className="mt-6 border-t border-ink-100 pt-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
              Resposta
            </p>
            <div className="mt-1 overflow-x-auto overflow-y-hidden py-1 leading-relaxed text-ink-800">
              {card.back}
            </div>
            {card.steps && card.steps.length > 0 ? (
              showSteps ? (
                <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-ink-700">
                  {card.steps.map((step, index) => (
                    <li key={index} className="overflow-x-auto overflow-y-hidden">
                      {step}
                    </li>
                  ))}
                </ol>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowSteps(true)}
                  className="mt-3 text-sm font-medium text-link-700 hover:underline"
                >
                  Ver a resolução
                </button>
              )
            ) : null}
          </div>
        ) : null}
      </article>

      {flipped ? (
        <div>
          <p className="mb-2 text-center text-sm text-ink-500">Você lembrou?</p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {FLASHCARD_RATINGS.map((rating, index) => (
              <button
                key={rating}
                type="button"
                disabled={saving}
                onClick={() => void answer(rating)}
                className={cn(
                  "flex min-h-12 flex-col items-center justify-center rounded-xl px-2 py-2.5 text-sm font-semibold transition-colors disabled:opacity-60",
                  RATING_STYLE[rating],
                )}
              >
                {FLASHCARD_RATING_LABEL[rating]}
                <span className="text-xs font-normal opacity-85">
                  {describeNextReview(card.state, rating)}
                </span>
                <span className="sr-only"> (tecla {index + 1})</span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => {
            hapticLight();
            setFlipped(true);
          }}
          className={buttonClass("primary", "lg", "w-full justify-center")}
        >
          Mostrar resposta
        </button>
      )}

      <p className="text-center text-xs text-ink-400 max-sm:hidden">
        Atalhos: espaço mostra a resposta, 1 a 4 respondem.
      </p>
    </div>
  );
}
