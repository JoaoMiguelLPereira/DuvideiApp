"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import { Alert } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { Input, Label, Textarea } from "@/components/ui/form";
import { messageOf, sendJson } from "@/lib/send-json";
import { cn, formatDateTime } from "@/lib/utils";
import type { ModerationTaskEntry } from "@/server/moderation-tasks";

/** Pendências da equipe: adicionar, marcar como resolvida e apagar. */
export function TaskList({ items }: { items: ModerationTaskEntry[] }) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [showNotes, setShowNotes] = useState(false);
  const [adding, setAdding] = useState(false);
  const [pending, setPending] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const open = items.filter((item) => !item.doneAt);
  const done = items.filter((item) => item.doneAt);

  async function add(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim()) return;
    setAdding(true);
    setError(null);
    try {
      await sendJson("/api/admin/tasks", "POST", { title, notes: notes || null });
      setTitle("");
      setNotes("");
      setShowNotes(false);
      router.refresh();
    } catch (addError) {
      setError(messageOf(addError));
    } finally {
      setAdding(false);
    }
  }

  async function run(id: string, action: () => Promise<unknown>) {
    setPending(id);
    setError(null);
    try {
      await action();
      router.refresh();
    } catch (actionError) {
      setError(messageOf(actionError));
    } finally {
      setPending(null);
    }
  }

  function row(item: ModerationTaskEntry) {
    const isDone = Boolean(item.doneAt);
    return (
      <li key={item.id} className="flex items-start gap-3 py-3">
        <input
          type="checkbox"
          checked={isDone}
          disabled={pending === item.id}
          aria-label={isDone ? `Reabrir: ${item.title}` : `Marcar como resolvida: ${item.title}`}
          onChange={() =>
            void run(item.id, () =>
              sendJson(`/api/admin/tasks/${item.id}`, "PATCH", { done: !isDone }),
            )
          }
          className="mt-0.5 size-5 shrink-0 cursor-pointer accent-brand-600"
        />
        <div className={cn("min-w-0 flex-1", isDone && "opacity-60")}>
          <p className={cn("text-sm font-medium text-ink-900", isDone && "line-through")}>
            {item.title}
          </p>
          {item.notes ? (
            <p className="mt-1 whitespace-pre-wrap text-sm text-ink-600">{item.notes}</p>
          ) : null}
          <p className="mt-1 text-xs text-ink-500">
            {item.createdBy ? `@${item.createdBy} · ` : ""}
            {formatDateTime(item.createdAt)}
            {item.doneAt
              ? ` · resolvida${item.doneBy ? ` por @${item.doneBy}` : ""} em ${formatDateTime(item.doneAt)}`
              : ""}
          </p>
        </div>
        <ConfirmButton
          size="xs"
          variant="ghost"
          disabled={pending === item.id}
          aria-label={`Apagar a pendência ${item.title}`}
          confirmLabel="Apagar?"
          onConfirm={() =>
            void run(item.id, () => sendJson(`/api/admin/tasks/${item.id}`, "DELETE"))
          }
        >
          Apagar
        </ConfirmButton>
      </li>
    );
  }

  return (
    <div className="space-y-5">
      <form onSubmit={add} className="space-y-3">
        <div>
          <Label htmlFor="task-title">O que falta fazer?</Label>
          <div className="flex gap-2">
            <Input
              id="task-title"
              value={title}
              maxLength={200}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Ex.: revisar as provas de Cálculo 3 enviadas esta semana"
            />
            <Button type="submit" disabled={adding || !title.trim()}>
              {adding ? "Adicionando..." : "Adicionar"}
            </Button>
          </div>
        </div>
        {showNotes ? (
          <div>
            <Label htmlFor="task-notes">Detalhes</Label>
            <Textarea
              id="task-notes"
              value={notes}
              maxLength={2000}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Links, contexto, quem vai fazer..."
            />
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setShowNotes(true)}
            className="text-sm font-medium text-link-700 hover:underline"
          >
            + Adicionar detalhes
          </button>
        )}
      </form>

      {error ? <Alert tone="error">{error}</Alert> : null}

      {open.length === 0 ? (
        <p className="text-sm text-ink-500">Nenhuma pendência aberta. 🎉</p>
      ) : (
        <ul className="divide-y divide-ink-100">{open.map(row)}</ul>
      )}

      {done.length > 0 ? (
        <details className="group">
          <summary className="cursor-pointer text-sm font-medium text-ink-600 hover:text-ink-900">
            Resolvidas ({done.length})
          </summary>
          <ul className="mt-2 divide-y divide-ink-100">{done.map(row)}</ul>
        </details>
      ) : null}
    </div>
  );
}
