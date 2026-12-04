"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

import {
  FEEDBACK_CATEGORIES,
  feedbackCategoryLabels,
  MAX_FEEDBACK_MESSAGE,
  type FeedbackCategoryValue,
} from "@respondeaki/core";

import { Alert } from "@/components/ui/badge";
import { Button, buttonClass } from "@/components/ui/button";
import { Label, Select, Textarea } from "@/components/ui/form";
import { messageOf, sendJson } from "@/lib/send-json";
import { cn } from "@/lib/utils";

const RATING_LABELS = ["", "Muito ruim", "Ruim", "Ok", "Bom", "Ótimo"];

export function FeedbackForm({ page }: { page: string | null }) {
  const [rating, setRating] = useState(0);
  const [category, setCategory] = useState<FeedbackCategoryValue>("GERAL");
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (rating === 0) {
      setError("Escolha uma nota de 1 a 5 estrelas.");
      return;
    }
    setPending(true);
    setError(null);
    try {
      await sendJson("/api/feedback", "POST", { rating, category, message, page });
      setSent(true);
    } catch (requestError) {
      setError(messageOf(requestError));
    } finally {
      setPending(false);
    }
  }

  if (sent) {
    return (
      <div className="space-y-4 text-center">
        <p className="text-4xl" aria-hidden>
          🙌
        </p>
        <p className="text-lg font-semibold text-ink-900">Valeu pela avaliação!</p>
        <p className="text-sm text-ink-500">A gente lê todas. Pode mandar outra quando quiser.</p>
        <div className="flex justify-center gap-2">
          <Button
            size="sm"
            variant="secondary"
            onClick={() => {
              setSent(false);
              setRating(0);
              setMessage("");
            }}
          >
            Mandar outra
          </Button>
          <Link href={page ?? "/painel"} className={buttonClass("primary", "sm")}>
            Voltar
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      {error ? <Alert tone="error">{error}</Alert> : null}

      <fieldset>
        <legend className="mb-2 text-sm font-medium text-ink-700">Que nota você dá para o site?</legend>
        <div className="flex items-center gap-1" role="radiogroup" aria-label="Nota">
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={rating === value}
              aria-label={`${value} ${value === 1 ? "estrela" : "estrelas"}: ${RATING_LABELS[value]}`}
              onClick={() => setRating(value)}
              className={cn(
                "grid size-11 place-items-center rounded-xl text-2xl transition-transform hover:scale-110",
                value <= rating ? "text-amber-400" : "text-ink-200",
              )}
            >
              ★
            </button>
          ))}
          <span className="ml-2 text-sm text-ink-500">{RATING_LABELS[rating]}</span>
        </div>
      </fieldset>

      <div>
        <Label htmlFor="feedback-category">Sobre o quê?</Label>
        <Select
          id="feedback-category"
          value={category}
          onChange={(event) => setCategory(event.target.value as FeedbackCategoryValue)}
        >
          {FEEDBACK_CATEGORIES.map((value) => (
            <option key={value} value={value}>
              {feedbackCategoryLabels[value]}
            </option>
          ))}
        </Select>
      </div>

      <div>
        <Label htmlFor="feedback-message">O que pode melhorar?</Label>
        <Textarea
          id="feedback-message"
          required
          minLength={5}
          maxLength={MAX_FEEDBACK_MESSAGE}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Conte o que achou, o que faltou, o que te atrapalhou..."
          className="min-h-32"
        />
        <p className="mt-1 text-right text-xs tabular-nums text-ink-400">
          {message.length}/{MAX_FEEDBACK_MESSAGE}
        </p>
      </div>

      <Button type="submit" disabled={pending}>
        {pending ? "Enviando..." : "Enviar avaliação"}
      </Button>
    </form>
  );
}
