"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import { reportReasonLabels, reportReasonsFor } from "@respondeaki/core";

import { Alert } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FieldHint, Input, Label, Select, Textarea } from "@/components/ui/form";
import { cn } from "@/lib/utils";

type Kind = "USER" | "FEED_POST" | "DOCUMENT";

const KINDS: { value: Kind; label: string }[] = [
  { value: "USER", label: "Uma conta" },
  { value: "FEED_POST", label: "Uma publicação" },
  { value: "DOCUMENT", label: "Um material" },
];

/** Tira o id do link colado: /feed/<id> ou /biblioteca/<id>. */
function idFromLink(kind: "FEED_POST" | "DOCUMENT", raw: string): string | null {
  const prefix = kind === "FEED_POST" ? "feed" : "biblioteca";
  const match = raw.trim().match(new RegExp(`/${prefix}/([a-z0-9]+)`, "i"));
  if (match) return match[1];
  // colou só o id
  return /^[a-z0-9]{10,40}$/i.test(raw.trim()) ? raw.trim() : null;
}

export function ReportForm() {
  const router = useRouter();
  const [kind, setKind] = useState<Kind>("USER");
  const [target, setTarget] = useState("");
  const [reason, setReason] = useState<string>(reportReasonsFor.USER[0]);
  const [details, setDetails] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  function choose(next: Kind) {
    setKind(next);
    setTarget("");
    setReason(reportReasonsFor[next][0]);
    setError(null);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    let body: Record<string, unknown>;
    if (kind === "USER") {
      body = { targetType: "USER", handle: target };
    } else {
      const id = idFromLink(kind, target);
      if (!id) {
        setError(
          kind === "FEED_POST"
            ? "Cole o link da publicação (ex.: kfokar.com.br/feed/…)."
            : "Cole o link do material (ex.: kfokar.com.br/biblioteca/…).",
        );
        return;
      }
      body = { targetType: kind, targetId: id };
    }

    setPending(true);
    try {
      const response = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...body, reason, details: details.trim() || undefined }),
      });
      const data = (await response.json().catch(() => null)) as { error?: string } | null;
      if (!response.ok) throw new Error(data?.error ?? "Não foi possível enviar a denúncia.");
      setSent(true);
      setTarget("");
      setDetails("");
      router.refresh();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Erro inesperado.");
    } finally {
      setPending(false);
    }
  }

  if (sent) {
    return (
      <div className="space-y-3">
        <Alert tone="success">
          Denúncia enviada. A moderação vai analisar — obrigado por ajudar!
        </Alert>
        <Button size="sm" variant="secondary" onClick={() => setSent(false)}>
          Fazer outra denúncia
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <Label>O que você quer denunciar?</Label>
        <div role="radiogroup" className="flex flex-wrap gap-2">
          {KINDS.map((item) => (
            <button
              key={item.value}
              type="button"
              role="radio"
              aria-checked={kind === item.value}
              onClick={() => choose(item.value)}
              className={cn(
                "rounded-xl px-3.5 py-2 text-sm font-medium ring-1 ring-inset transition-colors",
                kind === item.value
                  ? "bg-brand-600 text-white ring-brand-600"
                  : "bg-surface text-ink-700 ring-ink-200 hover:bg-ink-100/70",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {error ? <Alert tone="error">{error}</Alert> : null}

      <div>
        <Label htmlFor="report-target">{kind === "USER" ? "@ da conta" : "Link"}</Label>
        <Input
          id="report-target"
          value={target}
          maxLength={300}
          autoComplete="off"
          spellCheck={false}
          onChange={(event) => setTarget(event.target.value)}
          placeholder={
            kind === "USER"
              ? "@fulano"
              : kind === "FEED_POST"
                ? "https://kfokar.com.br/feed/…"
                : "https://kfokar.com.br/biblioteca/…"
          }
          required
        />
        <FieldHint>
          {kind === "USER"
            ? "Pode colar o link do perfil também."
            : "Abra a publicação ou o material e copie o endereço da página."}
        </FieldHint>
      </div>

      <div>
        <Label htmlFor="report-form-reason">Motivo</Label>
        <Select id="report-form-reason" value={reason} onChange={(event) => setReason(event.target.value)}>
          {reportReasonsFor[kind].map((value) => (
            <option key={value} value={value}>
              {reportReasonLabels[value]}
            </option>
          ))}
        </Select>
      </div>

      <div>
        <Label htmlFor="report-form-details">Detalhes (opcional)</Label>
        <Textarea
          id="report-form-details"
          value={details}
          maxLength={1000}
          onChange={(event) => setDetails(event.target.value)}
          placeholder="O que aconteceu, onde e quando. Quanto mais contexto, mais rápido a moderação age."
        />
      </div>

      <Button type="submit" variant="danger" disabled={pending || !target.trim()}>
        {pending ? "Enviando..." : "Enviar denúncia"}
      </Button>
    </form>
  );
}
