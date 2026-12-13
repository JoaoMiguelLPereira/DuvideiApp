"use client";

import Link from "next/link";
import { useState } from "react";

import { Avatar } from "@/components/avatar";
import { RankBadge } from "@/components/rank-badge";
import { Alert, Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { Input, Label, Select, Textarea } from "@/components/ui/form";
import { UserMathText } from "@/components/user-math-text";
import { ACCEPTED_ANSWER_POINTS, nextRank } from "@/lib/ranks";
import { cn } from "@/lib/utils";
import type {
  AnswerItem,
  QuestionItem,
  QuestionPage,
  QuestionPerson,
} from "@/server/questions";

type Action =
  | { action: "ask"; title: string; body: string; exerciseRef: number | null }
  | { action: "answer"; questionId: string; body: string }
  | { action: "accept" | "vote" | "delete-answer"; answerId: string }
  | { action: "delete-question"; questionId: string };

function ago(iso: string): string {
  const seconds = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000);
  if (seconds < 60) return "agora";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `há ${minutes} min`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `há ${hours} h`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `há ${days} ${days === 1 ? "dia" : "dias"}`;
  return new Date(iso).toLocaleDateString("pt-BR");
}

function Byline({ person, at }: { person: QuestionPerson; at: string }) {
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-500">
      <Link
        href={`/u/${person.handle}`}
        className="flex items-center gap-1.5 font-medium text-ink-800 hover:underline"
      >
        <Avatar src={person.avatar} name={person.name} className="size-6 rounded-full text-[10px]" />
        {person.name}
      </Link>
      <RankBadge points={person.points} />
      <span>· {ago(at)}</span>
    </div>
  );
}

/**
 * Aba de perguntas de uma aula ou tema de exercícios. Quem pergunta escolhe a
 * melhor resposta, que rende pontos para o cargo de quem respondeu.
 */
export function QuestionsPanel({
  page,
  initialQuestions,
  exercises,
  itemLabel = "Exercício",
  viewerPoints,
}: {
  page: QuestionPage;
  initialQuestions: QuestionItem[];
  /** quantos exercícios a página tem, para o "sobre o exercício N" */
  exercises: number;
  itemLabel?: string;
  viewerPoints: number;
}) {
  const [questions, setQuestions] = useState(initialQuestions);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [asking, setAsking] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [exerciseRef, setExerciseRef] = useState("");
  const [filter, setFilter] = useState<"all" | "open">("all");

  async function send(action: Action): Promise<boolean> {
    setBusy(true);
    setError(null);
    try {
      const response = await fetch("/api/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...action, page }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        questions?: QuestionItem[];
        error?: string;
      };
      if (!response.ok || !data.questions) {
        setError(data.error ?? "Não deu certo. Tente de novo.");
        return false;
      }
      setQuestions(data.questions);
      return true;
    } catch {
      setError("Sem conexão. Tente de novo.");
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function ask(event: React.FormEvent) {
    event.preventDefault();
    const ok = await send({
      action: "ask",
      title,
      body,
      exerciseRef: exerciseRef ? Number(exerciseRef) : null,
    });
    if (ok) {
      setTitle("");
      setBody("");
      setExerciseRef("");
      setAsking(false);
    }
  }

  const next = nextRank(viewerPoints);
  const resolved = (question: QuestionItem) => question.answers.some((a) => a.accepted);
  const shown = filter === "open" ? questions.filter((q) => !resolved(q)) : questions;

  return (
    <section id="perguntas" className="scroll-mt-20 space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-ink-900">
            Perguntas{questions.length ? ` (${questions.length})` : ""}
          </h2>
          <p className="mt-1 text-sm text-ink-500">
            Travou em algo? Pergunte. A melhor resposta de cada pergunta vale{" "}
            {ACCEPTED_ANSWER_POINTS} pontos para o cargo de quem respondeu.
          </p>
        </div>
        {!asking ? (
          <Button size="sm" onClick={() => setAsking(true)}>
            Fazer uma pergunta
          </Button>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs text-ink-500">
        <span>Seu cargo:</span>
        <RankBadge points={viewerPoints} showPoints />
        {next ? (
          <span>
            faltam {next.min - viewerPoints} pts para {next.icon} {next.name}
          </span>
        ) : (
          <span>cargo máximo!</span>
        )}
      </div>

      {error ? <Alert tone="error">{error}</Alert> : null}

      {asking ? (
        <Card>
          <CardContent>
            <form onSubmit={ask} className="space-y-3">
              <div>
                <Label htmlFor="question-title">Sua pergunta</Label>
                <Input
                  id="question-title"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  maxLength={150}
                  placeholder={`Ex.: Por que o limite do ${itemLabel.toLowerCase()} 3 dá zero?`}
                  autoFocus
                />
              </div>
              {exercises > 0 ? (
                <div>
                  <Label htmlFor="question-exercise">Sobre</Label>
                  <Select
                    id="question-exercise"
                    value={exerciseRef}
                    onChange={(event) => setExerciseRef(event.target.value)}
                  >
                    <option value="">A página toda</option>
                    {Array.from({ length: exercises }, (_, index) => (
                      <option key={index} value={String(index + 1)}>
                        {itemLabel} {index + 1}
                      </option>
                    ))}
                  </Select>
                </div>
              ) : null}
              <div>
                <Label htmlFor="question-body">Detalhes (opcional)</Label>
                <Textarea
                  id="question-body"
                  value={body}
                  onChange={(event) => setBody(event.target.value)}
                  maxLength={4000}
                  placeholder="O que você já tentou? Use $x^2$ para escrever fórmulas."
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="ghost" size="sm" onClick={() => setAsking(false)}>
                  Cancelar
                </Button>
                <Button type="submit" size="sm" disabled={busy || title.trim().length < 5}>
                  Publicar pergunta
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      ) : null}

      {questions.length > 0 ? (
        <div className="flex gap-2" role="group" aria-label="Filtrar perguntas">
          {(
            [
              ["all", "Todas"],
              ["open", "Sem melhor resposta"],
            ] as const
          ).map(([value, label]) => (
            <Button
              key={value}
              size="xs"
              variant={filter === value ? "obsidian" : "secondary"}
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
            >
              {label}
            </Button>
          ))}
        </div>
      ) : null}

      {shown.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-ink-300 px-4 py-6 text-center text-sm text-ink-500">
          {questions.length === 0
            ? "Ninguém perguntou nada aqui ainda. Seja a primeira pessoa!"
            : "Todas as perguntas já têm a melhor resposta escolhida."}
        </p>
      ) : (
        shown.map((question) => (
          <QuestionCard
            key={question.id}
            question={question}
            itemLabel={itemLabel}
            busy={busy}
            send={send}
          />
        ))
      )}
    </section>
  );
}

function QuestionCard({
  question,
  itemLabel,
  busy,
  send,
}: {
  question: QuestionItem;
  itemLabel: string;
  busy: boolean;
  send: (action: Action) => Promise<boolean>;
}) {
  const [open, setOpen] = useState(false);
  const [reply, setReply] = useState("");
  const accepted = question.answers.some((answer) => answer.accepted);
  const count = question.answers.length;

  async function answer(event: React.FormEvent) {
    event.preventDefault();
    if (await send({ action: "answer", questionId: question.id, body: reply })) setReply("");
  }

  return (
    <Card>
      <CardContent className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          {question.exerciseRef ? (
            <Badge variant="brand">
              {itemLabel} {question.exerciseRef}
            </Badge>
          ) : null}
          {accepted ? <Badge variant="success">✓ Resolvida</Badge> : null}
        </div>
        <h3 className="text-base font-semibold text-ink-900">{question.title}</h3>
        <Byline person={question.author} at={question.createdAt} />
        {question.body ? (
          <UserMathText text={question.body} className="text-sm leading-relaxed text-ink-800" />
        ) : null}

        <div className="flex flex-wrap items-center gap-2">
          <Button variant="secondary" size="xs" onClick={() => setOpen((value) => !value)} aria-expanded={open}>
            {open
              ? "Esconder respostas"
              : count === 0
                ? "Responder"
                : `${count} ${count === 1 ? "resposta" : "respostas"}`}
          </Button>
          {question.canDelete ? (
            <ConfirmButton
              variant="ghost"
              size="xs"
              disabled={busy}
              confirmLabel="Apagar mesmo?"
              onConfirm={() => void send({ action: "delete-question", questionId: question.id })}
            >
              Apagar pergunta
            </ConfirmButton>
          ) : null}
        </div>

        {open ? (
          <div className="space-y-3 border-t border-ink-100 pt-3">
            {question.mine && count > 0 && !accepted ? (
              <p className="text-xs text-ink-500">
                Alguma resposta te ajudou? Escolha a melhor: quem respondeu ganha{" "}
                {ACCEPTED_ANSWER_POINTS} pontos.
              </p>
            ) : null}
            {question.answers.map((item) => (
              <AnswerRow
                key={item.id}
                answer={item}
                canAccept={question.mine}
                busy={busy}
                send={send}
              />
            ))}
            <form onSubmit={answer} className="space-y-2">
              <Label htmlFor={`reply-${question.id}`} className="sr-only">
                Sua resposta
              </Label>
              <Textarea
                id={`reply-${question.id}`}
                value={reply}
                onChange={(event) => setReply(event.target.value)}
                maxLength={4000}
                placeholder="Escreva uma resposta. Use $...$ para fórmulas."
                className="min-h-20"
              />
              <div className="flex justify-end">
                <Button type="submit" size="sm" disabled={busy || reply.trim().length < 2}>
                  Responder
                </Button>
              </div>
            </form>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}

function AnswerRow({
  answer,
  canAccept,
  busy,
  send,
}: {
  answer: AnswerItem;
  canAccept: boolean;
  busy: boolean;
  send: (action: Action) => Promise<boolean>;
}) {
  return (
    <div
      className={cn(
        "space-y-2 rounded-xl px-3 py-3",
        answer.accepted ? "bg-emerald-50 ring-1 ring-inset ring-emerald-100" : "bg-ink-50",
      )}
    >
      {answer.accepted ? (
        <p className="text-xs font-semibold text-emerald-700">✓ Melhor resposta</p>
      ) : null}
      <Byline person={answer.author} at={answer.createdAt} />
      <UserMathText text={answer.body} className="text-sm leading-relaxed text-ink-800" />
      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant={answer.voted ? "obsidian" : "secondary"}
          size="xs"
          disabled={busy || answer.mine}
          aria-pressed={answer.voted}
          title={answer.mine ? "Você não pode votar na sua resposta" : "Marcar como útil"}
          onClick={() => void send({ action: "vote", answerId: answer.id })}
        >
          ▲ Útil{answer.votes ? ` · ${answer.votes}` : ""}
        </Button>
        {canAccept ? (
          <Button
            variant={answer.accepted ? "secondary" : "primary"}
            size="xs"
            disabled={busy}
            onClick={() => void send({ action: "accept", answerId: answer.id })}
          >
            {answer.accepted ? "Desmarcar melhor resposta" : "Escolher como melhor"}
          </Button>
        ) : null}
        {answer.canDelete ? (
          <ConfirmButton
            variant="ghost"
            size="xs"
            disabled={busy}
            confirmLabel="Apagar mesmo?"
            onConfirm={() => void send({ action: "delete-answer", answerId: answer.id })}
          >
            Apagar
          </ConfirmButton>
        ) : null}
      </div>
    </div>
  );
}
