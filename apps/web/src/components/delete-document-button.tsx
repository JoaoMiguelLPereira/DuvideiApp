"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";

/**
 * Excluir um material próprio. Pede confirmação, porque não dá para desfazer.
 * `redirectTo` leva a outra página depois (ex.: saindo da página do material).
 */
export function DeleteDocumentButton({
  documentId,
  title,
  redirectTo,
  className,
}: {
  documentId: string;
  title: string;
  redirectTo?: string;
  className?: string;
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function remove() {
    const ok = window.confirm(
      `Excluir “${title}”?\n\nO PDF sai da biblioteca para todo mundo, junto com curtidas e salvos. Não dá para desfazer.`,
    );
    if (!ok) return;

    setPending(true);
    setError(null);
    try {
      const response = await fetch(`/api/documents/${documentId}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(data?.error ?? "Não foi possível excluir.");
      }
      if (redirectTo) router.replace(redirectTo);
      router.refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Não foi possível excluir.");
      setPending(false);
    }
  }

  return (
    <div className={className}>
      <Button
        type="button"
        variant="secondary"
        size="sm"
        disabled={pending}
        onClick={() => void remove()}
        className="w-full text-danger-700 hover:text-danger-700"
      >
        {pending ? "Excluindo…" : "Excluir"}
      </Button>
      {error ? (
        <p role="alert" className="mt-1 text-xs text-danger-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}
