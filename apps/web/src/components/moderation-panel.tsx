"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import {
  SANCTION_DURATIONS,
  sanctionDurationLabels,
  type SanctionDuration,
} from "@respondeaki/core";

import { Alert, Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { Label, Select, Textarea } from "@/components/ui/form";
import { messageOf, sendJson } from "@/lib/send-json";
import { formatDateTime } from "@/lib/utils";
import type { ModerationPanel as Panel } from "@/server/sanctions";

type Mode = null | "mute" | "restrict" | "delete";

/**
 * Ações da moderação no perfil de alguém. Moderadores silenciam, restringem
 * e pedem a exclusão; admins também excluem direto.
 */
export function ModerationPanel({ panel }: { panel: Panel }) {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>(null);
  const [duration, setDuration] = useState<SanctionDuration>("24h");
  const [reason, setReason] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const base = `/api/moderation/users/${panel.targetId}`;

  async function run(action: () => Promise<unknown>, done: string, after?: () => void) {
    setPending(true);
    setError(null);
    setNotice(null);
    try {
      await action();
      setNotice(done);
      setMode(null);
      setReason("");
      if (after) after();
      else router.refresh();
    } catch (actionError) {
      setError(messageOf(actionError));
    } finally {
      setPending(false);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mode === "mute" || mode === "restrict") {
      void run(
        () => sendJson(`${base}/sanction`, "POST", { kind: mode, duration, reason }),
        mode === "mute" ? "Conta silenciada." : "Conta restrita.",
      );
    } else if (mode === "delete") {
      if (panel.isAdminViewer) {
        void run(
          () => sendJson(base, "DELETE", { reason }),
          "Conta excluída.",
          () => router.push("/moderacao"),
        );
      } else {
        void run(
          () => sendJson(`${base}/deletion-request`, "POST", { reason }),
          "Pedido de exclusão enviado aos administradores.",
        );
      }
    }
  }

  const deleteLabel = panel.isAdminViewer ? "Excluir conta" : "Pedir exclusão";

  return (
    <Card className="mt-6 ring-amber-300/60">
      <CardContent className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-sm font-semibold text-ink-900">Moderação</h2>
          {panel.restrictedUntil ? (
            <Badge variant="danger">restrita {panel.restrictedUntil}</Badge>
          ) : null}
          {panel.mutedUntil ? <Badge variant="warning">silenciada {panel.mutedUntil}</Badge> : null}
          {!panel.mutedUntil && !panel.restrictedUntil ? <Badge>sem sanções</Badge> : null}
        </div>

        {panel.reason ? (
          <p className="text-sm text-ink-600">
            <span className="font-medium text-ink-800">Motivo:</span> {panel.reason}
          </p>
        ) : null}

        {panel.openRequest ? (
          <Alert tone="info">
            Pedido de exclusão aberto
            {panel.openRequest.by ? ` por @${panel.openRequest.by}` : ""}: “{panel.openRequest.reason}”
            {panel.isAdminViewer ? " — decida na aba Exclusões da moderação." : ""}
          </Alert>
        ) : null}

        {notice ? <Alert tone="success">{notice}</Alert> : null}
        {error ? <Alert tone="error">{error}</Alert> : null}

        <div className="flex flex-wrap gap-2">
          {panel.mutedUntil ? (
            <ConfirmButton
              size="sm"
              variant="secondary"
              disabled={pending}
              confirmLabel="Retirar silêncio?"
              onConfirm={() =>
                void run(() => sendJson(`${base}/sanction`, "DELETE", { kind: "mute" }), "Silêncio retirado.")
              }
            >
              Retirar silêncio
            </ConfirmButton>
          ) : (
            <Button size="sm" variant="secondary" disabled={pending} onClick={() => setMode("mute")}>
              Silenciar
            </Button>
          )}
          {panel.restrictedUntil ? (
            <ConfirmButton
              size="sm"
              variant="secondary"
              disabled={pending}
              confirmLabel="Retirar restrição?"
              onConfirm={() =>
                void run(
                  () => sendJson(`${base}/sanction`, "DELETE", { kind: "restrict" }),
                  "Restrição retirada.",
                )
              }
            >
              Retirar restrição
            </ConfirmButton>
          ) : (
            <Button size="sm" variant="secondary" disabled={pending} onClick={() => setMode("restrict")}>
              Restringir
            </Button>
          )}
          {panel.openRequest && !panel.isAdminViewer ? null : (
            <Button size="sm" variant="danger" disabled={pending} onClick={() => setMode("delete")}>
              {deleteLabel}
            </Button>
          )}
        </div>

        {mode ? (
          <form onSubmit={submit} className="space-y-3 rounded-xl bg-ink-50 p-4 ring-1 ring-ink-200/70">
            <p className="text-sm text-ink-700">
              {mode === "mute"
                ? `@${panel.handle} continua entrando e estudando, mas não publica, comenta, manda mensagens nem envia materiais.`
                : mode === "restrict"
                  ? `@${panel.handle} sai do site e não consegue entrar até o prazo acabar.`
                  : panel.isAdminViewer
                    ? `Apaga para sempre a conta de @${panel.handle}, com publicações, mensagens e materiais. Não dá para desfazer.`
                    : `Os administradores recebem o pedido e decidem se excluem a conta de @${panel.handle}.`}
            </p>

            {mode !== "delete" ? (
              <div>
                <Label htmlFor="sanction-duration">Por quanto tempo</Label>
                <Select
                  id="sanction-duration"
                  value={duration}
                  onChange={(event) => setDuration(event.target.value as SanctionDuration)}
                >
                  {SANCTION_DURATIONS.map((value) => (
                    <option key={value} value={value}>
                      {sanctionDurationLabels[value]}
                    </option>
                  ))}
                </Select>
              </div>
            ) : null}

            <div>
              <Label htmlFor="sanction-reason">
                Motivo{mode === "delete" ? "" : " (a pessoa vê este texto)"}
              </Label>
              <Textarea
                id="sanction-reason"
                value={reason}
                maxLength={mode === "delete" ? 1000 : 500}
                onChange={(event) => setReason(event.target.value)}
                placeholder={
                  mode === "delete"
                    ? "Por que esta conta deve ser excluída? Cite as denúncias, se houver."
                    : "Ex.: comentários ofensivos repetidos no feed"
                }
                required
              />
            </div>

            <div className="flex gap-2">
              <Button
                type="submit"
                size="sm"
                variant={mode === "delete" ? "danger" : "primary"}
                disabled={pending || reason.trim().length < (mode === "delete" ? 10 : 3)}
              >
                {pending
                  ? "Enviando..."
                  : mode === "mute"
                    ? "Silenciar"
                    : mode === "restrict"
                      ? "Restringir"
                      : panel.isAdminViewer
                        ? "Excluir para sempre"
                        : "Enviar pedido"}
              </Button>
              <Button type="button" size="sm" variant="ghost" disabled={pending} onClick={() => setMode(null)}>
                Cancelar
              </Button>
            </div>
          </form>
        ) : null}

        {panel.logs.length > 0 ? (
          <div className="border-t border-ink-100 pt-3">
            <p className="text-xs font-medium uppercase tracking-wide text-ink-400">Histórico</p>
            <ul className="mt-2 space-y-1.5">
              {panel.logs.map((log, index) => (
                <li key={index} className="text-xs text-ink-500">
                  <span className="text-ink-700">{log.text}</span>
                  {log.until ? ` ${log.until}` : ""} · {formatDateTime(log.createdAt)}
                  {log.reason ? <span className="block text-ink-400">“{log.reason}”</span> : null}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
