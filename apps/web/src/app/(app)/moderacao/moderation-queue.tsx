"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Alert, Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export type ReportItem = {
  id: string;
  reason: string;
  details: string | null;
  createdAt: string;
  reporter: { name: string; handle: string };
  document: {
    id: string;
    title: string;
    status: string;
    subject: string;
    author: string;
  } | null;
};

export function ModerationQueue({ reports }: { reports: ReportItem[] }) {
  const router = useRouter();
  const [pending, setPending] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function patch(url: string, body: unknown) {
    const response = await fetch(url, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = (await response.json().catch(() => null)) as {
      error?: string;
    } | null;
    if (!response.ok) throw new Error(data?.error ?? "Falha na ação.");
  }

  async function act(
    reportId: string,
    action:
      | { documentId: string; status: "REJECTED" | "REMOVED" }
      | { resolve: "dismissed" },
  ) {
    setPending(reportId);
    setError(null);

    try {
      if ("resolve" in action) {
        await patch(`/api/admin/reports/${reportId}`, {
          action: action.resolve,
        });
      } else {
        await patch(`/api/admin/documents/${action.documentId}`, {
          status: action.status,
        });
        await patch(`/api/admin/reports/${reportId}`, { action: "resolved" });
      }
      router.refresh();
    } catch (moderationError) {
      setError(
        moderationError instanceof Error
          ? moderationError.message
          : "Erro inesperado.",
      );
    } finally {
      setPending(null);
    }
  }

  if (reports.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-base font-medium text-ink-800">
            Nenhuma denúncia aberta
          </p>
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

      {reports.map((report) => (
        <Card key={report.id}>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="danger">{report.reason}</Badge>
                  <span className="text-xs text-ink-400">
                    {new Date(report.createdAt).toLocaleString("pt-BR")}
                  </span>
                </div>

                {report.document ? (
                  <>
                    <h2 className="mt-2 text-base font-semibold text-ink-900">
                      {report.document.title}
                    </h2>
                    <p className="mt-1 text-sm text-ink-500">
                      {report.document.subject} · por {report.document.author}
                      {report.document.status !== "APPROVED" ? (
                        <Badge variant="warning" className="ml-2">
                          {report.document.status}
                        </Badge>
                      ) : null}
                    </p>
                  </>
                ) : (
                  <p className="mt-2 text-sm text-ink-500">
                    (documento removido)
                  </p>
                )}

                {report.details ? (
                  <p className="mt-2 max-w-2xl rounded-lg bg-ink-50 p-3 text-sm text-ink-600">
                    “{report.details}”
                  </p>
                ) : null}

                <p className="mt-2 text-xs text-ink-400">
                  Denunciado por {report.reporter.name} (@
                  {report.reporter.handle})
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-ink-100 pt-4">
              {report.document ? (
                <>
                  <Button
                    size="sm"
                    variant="danger"
                    disabled={pending === report.id}
                    onClick={() =>
                      act(report.id, {
                        documentId: report.document!.id,
                        status: "REMOVED",
                      })
                    }
                  >
                    Remover material
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    disabled={pending === report.id}
                    onClick={() =>
                      act(report.id, {
                        documentId: report.document!.id,
                        status: "REJECTED",
                      })
                    }
                  >
                    Recusar material
                  </Button>
                </>
              ) : null}

              <Button
                size="sm"
                variant="ghost"
                disabled={pending === report.id}
                onClick={() => act(report.id, { resolve: "dismissed" })}
              >
                Dispensar denúncia
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
