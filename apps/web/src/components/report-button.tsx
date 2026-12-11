"use client";

import { useEffect, useRef, useState } from "react";

import {
  reportReasonLabels,
  reportReasonsFor,
  reportTargetLabels,
  type ReportTargetValue,
} from "@respondeaki/core";

import { Alert } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { XIcon } from "@/components/ui/icons";
import { Label, Select, Textarea } from "@/components/ui/form";
import { cn } from "@/lib/utils";

const PLACEHOLDER: Record<ReportTargetValue, string> = {
  DOCUMENT: "Conte o que está errado (ex.: é minha prova e não autorizei a publicação)",
  USER: "Conte o que aconteceu: o que a pessoa fez, onde e quando",
  FEED_POST: "Conte o que há de errado nesta publicação",
  FEED_COMMENT: "Conte o que há de errado neste comentário",
};

const TRIGGER_LABEL: Record<ReportTargetValue, string> = {
  DOCUMENT: "Denunciar material",
  USER: "Denunciar conta",
  FEED_POST: "Denunciar",
  FEED_COMMENT: "Denunciar",
};

/**
 * Botão "Denunciar" que abre um diálogo com motivo e detalhes. Serve para
 * material, conta, publicação e comentário do feed.
 */
export function ReportButton({
  targetType,
  targetId,
  className,
}: {
  targetType: ReportTargetValue;
  targetId: string;
  className?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const reasons = reportReasonsFor[targetType];
  const [reason, setReason] = useState<string>(reasons[0]);
  const [details, setDetails] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  // fecha com Esc também limpa o estado de "enviada"
  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const onClose = () => {
      if (status === "done") {
        setStatus("idle");
        setDetails("");
      }
      setError(null);
    };
    element.addEventListener("close", onClose);
    return () => element.removeEventListener("close", onClose);
  }, [status]);

  async function submit() {
    setStatus("sending");
    setError(null);
    try {
      const response = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          targetType,
          targetId,
          reason,
          details: details.trim() || undefined,
        }),
      });
      const data = (await response.json().catch(() => null)) as { error?: string } | null;
      if (!response.ok) throw new Error(data?.error ?? "Não foi possível enviar a denúncia.");
      setStatus("done");
    } catch (reportError) {
      setError(reportError instanceof Error ? reportError.message : "Erro inesperado.");
      setStatus("idle");
    }
  }

  const id = `report-${targetType}-${targetId}`;

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className={cn(
          "text-xs font-medium text-ink-400 underline-offset-2 hover:text-danger-600 hover:underline",
          className,
        )}
      >
        {TRIGGER_LABEL[targetType]}
      </button>

      <dialog
        ref={dialog}
        aria-labelledby={`${id}-title`}
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl bg-surface p-0 text-left text-ink-900 shadow-xl ring-1 ring-ink-200 backdrop:bg-black/50"
      >
        <div className="space-y-4 p-5">
          <div className="flex items-start justify-between gap-3">
            <h2 id={`${id}-title`} className="text-base font-semibold">
              Denunciar {reportTargetLabels[targetType].toLowerCase()}
            </h2>
            <button
              type="button"
              aria-label="Fechar"
              onClick={() => dialog.current?.close()}
              className="-m-1 grid size-8 place-items-center rounded-lg text-ink-400 hover:bg-ink-100 hover:text-ink-900"
            >
              <XIcon className="size-4" />
            </button>
          </div>

          {status === "done" ? (
            <>
              <Alert tone="success">
                Denúncia enviada. A moderação vai analisar — obrigado por ajudar!
              </Alert>
              <div className="flex justify-end">
                <Button size="sm" variant="secondary" onClick={() => dialog.current?.close()}>
                  Fechar
                </Button>
              </div>
            </>
          ) : (
            <>
              {error ? <Alert tone="error">{error}</Alert> : null}

              <div>
                <Label htmlFor={`${id}-reason`}>Motivo</Label>
                <Select
                  id={`${id}-reason`}
                  value={reason}
                  onChange={(event) => setReason(event.target.value)}
                >
                  {reasons.map((value) => (
                    <option key={value} value={value}>
                      {reportReasonLabels[value]}
                    </option>
                  ))}
                </Select>
              </div>

              <div>
                <Label htmlFor={`${id}-details`}>Detalhes (opcional)</Label>
                <Textarea
                  id={`${id}-details`}
                  value={details}
                  maxLength={1000}
                  onChange={(event) => setDetails(event.target.value)}
                  placeholder={PLACEHOLDER[targetType]}
                />
              </div>

              <p className="text-xs text-ink-500">
                Quem foi denunciado não fica sabendo quem denunciou.
              </p>

              <div className="flex justify-end gap-2">
                <Button size="sm" variant="ghost" onClick={() => dialog.current?.close()}>
                  Cancelar
                </Button>
                <Button
                  size="sm"
                  variant="danger"
                  disabled={status === "sending"}
                  onClick={() => void submit()}
                >
                  {status === "sending" ? "Enviando..." : "Enviar denúncia"}
                </Button>
              </div>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
