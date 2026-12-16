"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/form";
import { cn } from "@/lib/utils";

const MAX = 500;

/**
 * "O que eu aprendi": anotação opcional da sessão de estudo. Dá para escrever
 * durante a sessão ou depois, na lista de sessões. Fica privada; só aparece
 * para alguém se a pessoa compartilhar a sessão na conversa.
 */
export function SessionNote({
  sessionId,
  initialNote,
  tone = "light",
  className,
}: {
  sessionId: string;
  initialNote: string | null;
  /** "dark" para o cartão escuro do cronômetro do painel */
  tone?: "light" | "dark";
  className?: string;
}) {
  const router = useRouter();
  const [note, setNote] = useState(initialNote ?? "");
  const [draft, setDraft] = useState(initialNote ?? "");
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // outra aba ou o servidor mudou a anotação: acompanha, se não estiver editando
  useEffect(() => {
    if (!editing) {
      setNote(initialNote ?? "");
      setDraft(initialNote ?? "");
    }
  }, [initialNote, editing]);

  const dark = tone === "dark";
  const muted = dark ? "text-white/60" : "text-ink-400";
  const link = dark
    ? "text-white/85 hover:text-white"
    : "text-link-700 hover:underline";

  async function save() {
    const text = draft.trim();
    setSaving(true);
    setError(null);
    try {
      const response = await fetch(`/api/study-sessions/${sessionId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "note", note: text }),
      });
      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(payload?.error ?? "Não foi possível salvar.");
      }
      setNote(text);
      setDraft(text);
      setEditing(false);
      router.refresh();
    } catch (saveError) {
      setError(
        saveError instanceof Error ? saveError.message : "Erro inesperado.",
      );
    } finally {
      setSaving(false);
    }
  }

  if (!editing) {
    if (!note) {
      return (
        <button
          type="button"
          onClick={() => setEditing(true)}
          className={cn("text-xs font-medium", link, className)}
        >
          + O que eu aprendi
        </button>
      );
    }
    return (
      <div className={cn("space-y-1 text-left", className)}>
        <p className={cn("text-[11px] font-medium uppercase tracking-wide", muted)}>
          O que eu aprendi
        </p>
        <p
          className={cn(
            "whitespace-pre-wrap break-words text-sm",
            dark ? "text-white/90" : "text-ink-700",
          )}
        >
          {note}
        </p>
        <button
          type="button"
          onClick={() => setEditing(true)}
          className={cn("text-xs font-medium", link)}
        >
          Editar
        </button>
      </div>
    );
  }

  return (
    <div className={cn("w-full space-y-2 text-left", className)}>
      <label
        htmlFor={`nota-${sessionId}`}
        className={cn("text-xs font-medium", dark ? "text-white/80" : "text-ink-600")}
      >
        O que eu aprendi
      </label>
      <Textarea
        id={`nota-${sessionId}`}
        value={draft}
        maxLength={MAX}
        autoFocus
        rows={3}
        placeholder="Ex.: entendi quando usar a regra da cadeia e errei menos sinais nas parciais."
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
            event.preventDefault();
            void save();
          }
          if (event.key === "Escape") {
            setDraft(note);
            setEditing(false);
          }
        }}
        className={dark ? "border-white/15 bg-white/10 text-white placeholder:text-white/40" : undefined}
      />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className={cn("text-[11px]", muted)}>
          Só você vê. {draft.length}/{MAX}
        </span>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="xs"
            disabled={saving}
            className={dark ? "text-white/80 hover:bg-white/10" : undefined}
            onClick={() => {
              setDraft(note);
              setEditing(false);
              setError(null);
            }}
          >
            Cancelar
          </Button>
          <Button size="xs" disabled={saving} onClick={() => void save()}>
            {saving ? "Salvando..." : "Salvar"}
          </Button>
        </div>
      </div>
      {error ? <p className="text-xs text-red-500">{error}</p> : null}
    </div>
  );
}
