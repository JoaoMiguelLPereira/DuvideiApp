"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { ConfirmButton } from "@/components/ui/confirm-button";

export function DeleteSessionButton({
  sessionId,
  label,
  published,
}: {
  sessionId: string;
  /** qual sessão é, para leitores de tela */
  label: string;
  /** a publicação do feed some junto */
  published: boolean;
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  async function remove() {
    setPending(true);
    setFailed(false);
    try {
      const response = await fetch(
        `/api/study-sessions/${sessionId}${published ? "?publicacao=1" : ""}`,
        { method: "DELETE" },
      );
      // já apagada em outra aba: só falta atualizar a lista
      if (!response.ok && response.status !== 404) throw new Error();
      // a linha some com a lista nova; até lá, continua "Apagando..."
      router.refresh();
    } catch {
      setFailed(true);
      setPending(false);
      // pode ter sido publicada em outra aba: traz o estado atual
      router.refresh();
    }
  }

  return (
    <ConfirmButton
      size="xs"
      variant="ghost"
      className="shrink-0"
      disabled={pending}
      aria-label={`Apagar ${label}`}
      confirmLabel={published ? "Apagar com a publicação?" : "Apagar mesmo?"}
      onConfirm={() => void remove()}
    >
      {pending ? "Apagando..." : failed ? "Tentar de novo" : "Apagar"}
    </ConfirmButton>
  );
}
