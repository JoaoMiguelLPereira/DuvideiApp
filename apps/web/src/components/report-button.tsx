"use client";

import { useState } from "react";

import { REPORT_REASONS, reportReasonLabels } from "@respondeaki/core";

import { Alert } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label, Select, Textarea } from "@/components/ui/form";

export function ReportButton({ documentId }: { documentId: string }) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState<string>(REPORT_REASONS[0]);
  const [details, setDetails] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">(
    "idle",
  );
  const [error, setError] = useState<string | null>(null);

  async function submit() {
    setStatus("sending");
    setError(null);

    try {
      const response = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          targetType: "DOCUMENT",
          targetId: documentId,
          reason,
          details: details.trim() || undefined,
        }),
      });
      const data = (await response.json().catch(() => null)) as {
        error?: string;
      } | null;

      if (!response.ok) {
        throw new Error(data?.error ?? "Não foi possível enviar a denúncia.");
      }

      setStatus("done");
    } catch (reportError) {
      setError(
        reportError instanceof Error ? reportError.message : "Erro inesperado.",
      );
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <Alert tone="success" className="text-sm">
        Denúncia enviada. A moderação vai analisar — obrigado por ajudar!
      </Alert>
    );
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="text-xs font-medium text-ink-400 underline-offset-2 hover:text-danger-600 hover:underline"
      >
        Denunciar material
      </button>
    );
  }

  return (
    <div className="space-y-3 rounded-xl bg-ink-50 p-4 ring-1 ring-ink-200/70">
      {error ? <Alert tone="error">{error}</Alert> : null}

      <div>
        <Label htmlFor="report-reason">Motivo</Label>
        <Select
          id="report-reason"
          value={reason}
          onChange={(event) => setReason(event.target.value)}
        >
          {REPORT_REASONS.map((value) => (
            <option key={value} value={value}>
              {reportReasonLabels[value]}
            </option>
          ))}
        </Select>
      </div>

      <div>
        <Label htmlFor="report-details">Detalhes (opcional)</Label>
        <Textarea
          id="report-details"
          value={details}
          maxLength={1000}
          onChange={(event) => setDetails(event.target.value)}
          placeholder="Conte o que está errado (ex.: é minha prova e não autorizei a publicação)"
        />
      </div>

      <div className="flex gap-2">
        <Button size="sm" variant="danger" disabled={status === "sending"} onClick={submit}>
          {status === "sending" ? "Enviando..." : "Enviar denúncia"}
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setOpen(false)}>
          Cancelar
        </Button>
      </div>
    </div>
  );
}
