"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { ConfirmButton } from "@/components/ui/confirm-button";

export function DeletePostButton({
  postId,
  redirectTo,
}: {
  postId: string;
  redirectTo?: string;
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  async function remove() {
    setPending(true);
    setFailed(false);
    try {
      const response = await fetch(`/api/feed/${postId}`, { method: "DELETE" });
      if (!response.ok) throw new Error();
      if (redirectTo) router.push(redirectTo);
      router.refresh();
    } catch {
      setFailed(true);
      setPending(false);
    }
  }

  return (
    <ConfirmButton
      size="sm"
      variant="ghost"
      disabled={pending}
      confirmLabel="Apagar mesmo?"
      onConfirm={() => void remove()}
    >
      {pending ? "Apagando..." : failed ? "Não apagou, tentar de novo" : "Apagar"}
    </ConfirmButton>
  );
}
