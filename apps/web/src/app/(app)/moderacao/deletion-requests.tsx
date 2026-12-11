"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Alert } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { messageOf, sendJson } from "@/lib/send-json";
import { formatDateTime } from "@/lib/utils";
import type { DeletionRequestEntry } from "@/server/sanctions";

/** Pedidos de exclusão abertos por moderadores; só admin aprova ou recusa. */
export function DeletionRequests({
  items,
  canDecide,
}: {
  items: DeletionRequestEntry[];
  canDecide: boolean;
}) {
  const router = useRouter();
  const [pending, setPending] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function decide(id: string, approve: boolean) {
    setPending(id);
    setError(null);
    try {
      await sendJson(`/api/moderation/deletion-requests/${id}`, "PATCH", { approve });
      router.refresh();
    } catch (decideError) {
      setError(messageOf(decideError));
    } finally {
      setPending(null);
    }
  }

  if (items.length === 0) {
    return <p className="text-sm text-ink-500">Nenhum pedido de exclusão aberto.</p>;
  }

  return (
    <div className="space-y-3">
      {error ? <Alert tone="error">{error}</Alert> : null}
      {!canDecide ? (
        <p className="text-sm text-ink-500">Só administradores aprovam ou recusam os pedidos.</p>
      ) : null}
      <ul className="divide-y divide-ink-100">
        {items.map((item) => (
          <li key={item.id} className="space-y-2 py-3">
            <p className="text-sm">
              <Link href={`/u/${item.target.handle}`} className="font-medium text-ink-900 hover:text-link-700">
                {item.target.name} (@{item.target.handle})
              </Link>
            </p>
            <p className="whitespace-pre-wrap text-sm text-ink-700">“{item.reason}”</p>
            <p className="text-xs text-ink-400">
              Pedido {item.requestedBy ? `por @${item.requestedBy} ` : ""}em {formatDateTime(item.createdAt)}
            </p>
            {canDecide ? (
              <div className="flex flex-wrap gap-2">
                <ConfirmButton
                  size="sm"
                  variant="danger"
                  disabled={pending === item.id}
                  confirmLabel={`Excluir @${item.target.handle} para sempre?`}
                  onConfirm={() => void decide(item.id, true)}
                >
                  Aprovar e excluir conta
                </ConfirmButton>
                <Button
                  size="sm"
                  variant="ghost"
                  disabled={pending === item.id}
                  onClick={() => void decide(item.id, false)}
                >
                  Recusar
                </Button>
              </div>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
