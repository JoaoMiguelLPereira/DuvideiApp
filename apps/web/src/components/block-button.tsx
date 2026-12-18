"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { Button } from "@/components/ui/button";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { hapticLight, hapticWarning } from "@/lib/haptics";

export function BlockButton({
  handle,
  name,
  initialBlocked,
}: {
  handle: string;
  name: string;
  initialBlocked: boolean;
}) {
  const router = useRouter();
  const [blocked, setBlocked] = useState(initialBlocked);
  const [saving, setSaving] = useState(false);
  const [refreshing, startRefresh] = useTransition();
  const pending = saving || refreshing;

  async function toggle(next: boolean) {
    setSaving(true);
    if (next) hapticWarning();
    else hapticLight();
    try {
      const response = await fetch(
        `/api/users/${encodeURIComponent(handle)}/block`,
        { method: next ? "PUT" : "DELETE" },
      );
      if (!response.ok) return;
      setBlocked(next);
      startRefresh(() => router.refresh());
    } finally {
      setSaving(false);
    }
  }

  if (blocked) {
    return (
      <Button
        type="button"
        size="sm"
        variant="secondary"
        disabled={pending}
        aria-label={`Desbloquear ${name}`}
        onClick={() => void toggle(false)}
      >
        {pending ? "Aguarde..." : "Desbloquear"}
      </Button>
    );
  }

  return (
    <ConfirmButton
      size="sm"
      variant="ghost"
      disabled={pending}
      confirmLabel="Confirmar bloqueio?"
      aria-label={`Bloquear ${name}`}
      onConfirm={() => void toggle(true)}
    >
      {pending ? "Bloqueando..." : "Bloquear"}
    </ConfirmButton>
  );
}
