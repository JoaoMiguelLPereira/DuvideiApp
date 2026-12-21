"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";

import { reportTargetLabels } from "@respondeaki/core";

import { Alert, Badge } from "@/components/ui/badge";
import { Button, buttonClass } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { messageOf, sendJson } from "@/lib/send-json";
import { formatDateTime } from "@/lib/utils";
import type { ReportQueueItem } from "@/server/reports";

/** Fila de denúncias abertas: material, conta, publicação e comentário. */
export function ModerationQueue({ reports }: { reports: ReportQueueItem[] }) {
  const router = useRouter();
  const [pending, setPending] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function act(reportId: string, steps: (() => Promise<unknown>)[], resolution: "resolved" | "dismissed") {
    setPending(reportId);
    setError(null);
    try {
      for (const step of steps) await step();
      await sendJson(`/api/admin/reports/${reportId}`, "PATCH", { action: resolution });
      router.refresh();
    } catch (moderationError) {
      setError(messageOf(moderationError));
    } finally {
      setPending(null);
    }
  }

  if (reports.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-base font-medium text-ink-800">Nenhuma denúncia aberta</p>
          <p className="mt-2 text-sm text-ink-500">
            Tudo em dia por aqui. Novas denúncias aparecem nesta fila.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {error ? <Alert tone="error">{error}</Alert> : null}

      {reports.map((report) => {
        const busy = pending === report.id;
        const resolve = (steps: (() => Promise<unknown>)[] = []) => act(report.id, steps, "resolved");
        const target = describe(report);

        return (
          <Card key={report.id}>
            <CardContent className="space-y-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="brand">{reportTargetLabels[report.targetType]}</Badge>
                  <Badge variant="danger">{report.reason}</Badge>
                  {report.sameTarget > 1 ? (
                    <Badge variant="warning">{report.sameTarget} denúncias</Badge>
                  ) : null}
                  <span className="text-xs text-ink-400">{formatDateTime(report.createdAt)}</span>
                </div>

                <div className="mt-2">{target.body}</div>

                {report.details ? (
                  <p className="mt-2 max-w-2xl rounded-lg bg-ink-50 p-3 text-sm text-ink-600">
                    “{report.details}”
                  </p>
                ) : null}

                <p className="mt-2 text-xs text-ink-400">
                  {report.reporter
                    ? `Denunciado por ${report.reporter.name} (@${report.reporter.handle})`
                    : "Aberta pela moderação automática de fotos"}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 border-t border-ink-100 pt-4">
                {report.document ? (
                  <>
                    <Button
                      size="sm"
                      variant="danger"
                      disabled={busy}
                      onClick={() =>
                        resolve([
                          () =>
                            sendJson(`/api/admin/documents/${report.document!.id}`, "PATCH", {
                              status: "REMOVED",
                            }),
                        ])
                      }
                    >
                      Remover material
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      disabled={busy}
                      onClick={() =>
                        resolve([
                          () =>
                            sendJson(`/api/admin/documents/${report.document!.id}`, "PATCH", {
                              status: "REJECTED",
                            }),
                        ])
                      }
                    >
                      Recusar material
                    </Button>
                  </>
                ) : null}

                {report.post?.hidden ? (
                  <Button
                    size="sm"
                    variant="secondary"
                    disabled={busy}
                    onClick={() =>
                      act(
                        report.id,
                        [() => sendJson(`/api/feed/${report.post!.id}/visibility`, "PATCH", { hidden: false })],
                        "dismissed",
                      )
                    }
                  >
                    Liberar publicação
                  </Button>
                ) : report.post ? (
                  <Button
                    size="sm"
                    variant="secondary"
                    disabled={busy}
                    onClick={() =>
                      resolve([
                        () => sendJson(`/api/feed/${report.post!.id}/visibility`, "PATCH", { hidden: true }),
                      ])
                    }
                  >
                    Esconder publicação
                  </Button>
                ) : null}

                {report.post ? (
                  <ConfirmButton
                    size="sm"
                    variant="danger"
                    disabled={busy}
                    confirmLabel="Apagar publicação?"
                    onConfirm={() =>
                      void resolve([() => sendJson(`/api/feed/${report.post!.id}`, "DELETE")])
                    }
                  >
                    Apagar publicação
                  </ConfirmButton>
                ) : null}

                {report.comment ? (
                  <ConfirmButton
                    size="sm"
                    variant="danger"
                    disabled={busy}
                    confirmLabel="Apagar comentário?"
                    onConfirm={() =>
                      void resolve([
                        () =>
                          sendJson(
                            `/api/feed/${report.comment!.postId}/comments/${report.comment!.id}`,
                            "DELETE",
                          ),
                      ])
                    }
                  >
                    Apagar comentário
                  </ConfirmButton>
                ) : null}

                {target.author ? (
                  <Link href={`/u/${target.author}`} className={buttonClass("secondary", "sm")}>
                    {report.targetType === "USER" ? "Abrir perfil para agir" : `Perfil de @${target.author}`}
                  </Link>
                ) : null}

                {target.exists ? (
                  <Button size="sm" variant="ghost" disabled={busy} onClick={() => resolve()}>
                    Marcar como resolvida
                  </Button>
                ) : null}

                <Button
                  size="sm"
                  variant="ghost"
                  disabled={busy}
                  onClick={() =>
                    act(
                      report.id,
                      // dispensar = não há nada de errado; a publicação volta ao feed
                      report.post?.hidden
                        ? [() => sendJson(`/api/feed/${report.post!.id}/visibility`, "PATCH", { hidden: false })]
                        : [],
                      target.exists ? "dismissed" : "resolved",
                    )
                  }
                >
                  {target.exists ? "Dispensar denúncia" : "Fechar (já foi apagado)"}
                </Button>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

/** O que mostrar do alvo, o @ do responsável e se ele ainda existe. */
function describe(report: ReportQueueItem): { body: ReactNode; author: string | null; exists: boolean } {
  const gone = (what: string) => ({
    body: <p className="text-sm text-ink-500">({what} já foi apagado)</p>,
    author: null,
    exists: false,
  });

  switch (report.targetType) {
    case "DOCUMENT": {
      const doc = report.document;
      if (!doc) return gone("o material");
      return {
        body: (
          <>
            <Link
              href={`/biblioteca/${doc.id}`}
              className="text-base font-semibold text-ink-900 hover:text-link-700"
            >
              {doc.title}
            </Link>
            <p className="mt-1 text-sm text-ink-500">
              {doc.subject} · por {doc.author}
              {doc.status !== "APPROVED" ? (
                <Badge variant="warning" className="ml-2">
                  {doc.status}
                </Badge>
              ) : null}
            </p>
          </>
        ),
        author: null,
        exists: true,
      };
    }
    case "FEED_POST": {
      const post = report.post;
      if (!post) return gone("a publicação");
      return {
        body: (
          <>
            <p className="text-sm text-ink-500">
              Publicação de {post.author.name} (@{post.author.handle}) ·{" "}
              <Link href={`/feed/${post.id}`} className="font-medium text-link-700 hover:underline">
                ver no feed
              </Link>
            </p>
            {post.hidden ? (
              <p className="mt-1 text-xs font-medium text-amber-700">
                Escondida do feed{post.hiddenReason ? ` · ${post.hiddenReason}` : ""}
              </p>
            ) : null}
            <p className="mt-1 line-clamp-4 whitespace-pre-line text-sm text-ink-800">
              {post.text || (post.hasPhoto ? "(só foto)" : "(sem texto)")}
            </p>
            {post.hasPhoto ? <BlurredPhoto src={`/api/feed/${post.id}/photo`} /> : null}
          </>
        ),
        author: post.author.handle,
        exists: true,
      };
    }
    case "FEED_COMMENT": {
      const comment = report.comment;
      if (!comment) return gone("o comentário");
      return {
        body: (
          <>
            <p className="text-sm text-ink-500">
              Comentário de {comment.author.name} (@{comment.author.handle}) ·{" "}
              <Link
                href={`/feed/${comment.postId}`}
                className="font-medium text-link-700 hover:underline"
              >
                ver a publicação
              </Link>
            </p>
            <p className="mt-1 whitespace-pre-line text-sm text-ink-800">{comment.text}</p>
          </>
        ),
        author: comment.author.handle,
        exists: true,
      };
    }
    case "USER": {
      const user = report.user;
      if (!user) return gone("a conta");
      return {
        body: (
          <p className="text-base font-semibold text-ink-900">
            {user.name} <span className="font-normal text-ink-500">@{user.handle}</span>
            {user.role !== "USER" ? (
              <Badge variant="warning" className="ml-2">
                {user.role === "ADMIN" ? "admin" : "moderador"}
              </Badge>
            ) : null}
          </p>
        ),
        author: user.handle,
        exists: true,
      };
    }
  }
}

/** Miniatura borrada: o moderador decide quando olhar. */
function BlurredPhoto({ src }: { src: string }) {
  const [shown, setShown] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setShown((value) => !value)}
      className="relative mt-2 block overflow-hidden rounded-lg border border-ink-100"
      aria-label={shown ? "Borrar a foto de novo" : "Mostrar a foto"}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt="Foto da publicação denunciada"
        className={`h-40 w-auto max-w-full object-cover transition ${shown ? "" : "scale-110 blur-xl"}`}
      />
      {shown ? null : (
        <span className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white drop-shadow">
          Clique para ver
        </span>
      )}
    </button>
  );
}
