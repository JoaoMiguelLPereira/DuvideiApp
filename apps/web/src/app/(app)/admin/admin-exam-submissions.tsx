"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Alert, Badge, type BadgeVariant } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Select, Textarea } from "@/components/ui/form";
import { cn } from "@/lib/utils";

type Status = "PENDING" | "IN_REVIEW" | "PUBLISHED" | "REJECTED";

export type AdminExamSubmission = {
  id: string;
  institution: string;
  courseName: string;
  examLabel: string;
  hasAnswerKey: boolean;
  notes: string | null;
  status: Status;
  adminNote: string | null;
  createdAt: string;
  user: { name: string; handle: string; email: string };
  files: { name: string; size: number; contentType: string; role: "prova" | "gabarito" }[];
};

const LABEL: Record<Status, string> = {
  PENDING: "Recebida",
  IN_REVIEW: "Em análise",
  PUBLISHED: "Publicada",
  REJECTED: "Não aproveitada",
};

const VARIANT: Record<Status, BadgeVariant> = {
  PENDING: "neutral",
  IN_REVIEW: "warning",
  PUBLISHED: "success",
  REJECTED: "danger",
};

const FILTERS: { key: string; label: string; status?: Status }[] = [
  { key: "abertas", label: "Abertas" },
  { key: "PENDING", label: "Recebidas", status: "PENDING" },
  { key: "IN_REVIEW", label: "Em análise", status: "IN_REVIEW" },
  { key: "PUBLISHED", label: "Publicadas", status: "PUBLISHED" },
  { key: "REJECTED", label: "Não aproveitadas", status: "REJECTED" },
];

const sizeFormat = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 });

function Row({ item }: { item: AdminExamSubmission }) {
  const router = useRouter();
  const [status, setStatus] = useState<Status>(item.status);
  const [note, setNote] = useState(item.adminNote ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const changed = status !== item.status || note !== (item.adminNote ?? "");

  async function save() {
    setSaving(true);
    setError(null);
    try {
      const response = await fetch(`/api/admin/exam-submissions/${item.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, adminNote: note }),
      });
      const payload = (await response.json().catch(() => null)) as { error?: string } | null;
      if (!response.ok) throw new Error(payload?.error ?? "Não foi possível salvar.");
      router.refresh();
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Erro inesperado.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <li className="space-y-3 py-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-ink-900">
            {item.courseName} · {item.examLabel}
          </p>
          <p className="text-xs text-ink-500">
            {item.institution} · {new Date(item.createdAt).toLocaleString("pt-BR")} · por{" "}
            <Link href={`/u/${item.user.handle}`} className="text-link-700 hover:underline">
              @{item.user.handle}
            </Link>{" "}
            ({item.user.email})
          </p>
        </div>
        <div className="flex gap-1.5">
          {item.hasAnswerKey ? <Badge variant="brand">com gabarito</Badge> : null}
          <Badge variant={VARIANT[item.status]}>{LABEL[item.status]}</Badge>
        </div>
      </div>

      {item.notes ? (
        <p className="whitespace-pre-wrap rounded-lg bg-ink-50 px-3 py-2 text-xs text-ink-600">
          <span className="font-medium">Aluno:</span> {item.notes}
        </p>
      ) : null}

      <ul className="flex flex-wrap gap-2">
        {item.files.map((file, index) => (
          <li key={index}>
            <a
              href={`/api/admin/exam-submissions/${item.id}/files/${index}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-ink-200 px-2 py-1 text-xs text-ink-700 hover:border-brand-500 hover:text-link-700"
            >
              {file.role === "gabarito" ? "Gabarito" : "Prova"}: {file.name}
              <span className="text-ink-400">
                ({sizeFormat.format(file.size / 1024 / 1024)} MB)
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div className="grid gap-2 sm:grid-cols-[12rem_1fr_auto] sm:items-start">
        <Select
          value={status}
          onChange={(event) => setStatus(event.target.value as Status)}
          aria-label="Status do envio"
        >
          {(Object.keys(LABEL) as Status[]).map((key) => (
            <option key={key} value={key}>
              {LABEL[key]}
            </option>
          ))}
        </Select>
        <Textarea
          value={note}
          onChange={(event) => setNote(event.target.value)}
          maxLength={1000}
          rows={2}
          className="min-h-11"
          placeholder="Recado para o aluno (ex.: link da prova publicada ou motivo da recusa)"
        />
        <Button size="sm" disabled={!changed || saving} onClick={() => void save()}>
          {saving ? "Salvando..." : "Salvar"}
        </Button>
      </div>
      {error ? <Alert tone="error">{error}</Alert> : null}
    </li>
  );
}

/** Provas anteriores enviadas pelos alunos, para a equipe transformar em prova do site. */
export function AdminExamSubmissions({
  rows,
  counts,
  filter,
}: {
  rows: AdminExamSubmission[];
  counts: Partial<Record<Status, number>>;
  filter: string;
}) {
  return (
    <div className="space-y-3">
      <nav className="flex flex-wrap gap-1.5" aria-label="Filtrar envios">
        {FILTERS.map((item) => {
          const count =
            item.status !== undefined
              ? (counts[item.status] ?? 0)
              : (counts.PENDING ?? 0) + (counts.IN_REVIEW ?? 0);
          return (
            <Link
              key={item.key}
              href={item.key === "abertas" ? "/admin#provas" : `/admin?provas=${item.key}#provas`}
              scroll={false}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium",
                filter === item.key
                  ? "bg-ink-900 text-white"
                  : "bg-ink-100 text-ink-600 hover:bg-ink-200",
              )}
            >
              {item.label} ({count})
            </Link>
          );
        })}
      </nav>
      <Card>
        <CardContent className="pt-2">
          {rows.length === 0 ? (
            <p className="py-6 text-sm text-ink-500">Nenhuma prova aqui.</p>
          ) : (
            <ul className="divide-y divide-ink-100">
              {rows.map((item) => (
                <Row key={item.id} item={item} />
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
