"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { Button } from "@/components/ui/button";

type Props = {
  handle: string;
  name: string;
  isFollowing: boolean;
  /** a pessoa já segue quem está vendo: o botão vira "Seguir de volta" */
  followsYou?: boolean;
};

export function FollowButton({
  handle,
  name,
  isFollowing,
  followsYou = false,
}: Props) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [refreshing, startRefresh] = useTransition();
  const [failed, setFailed] = useState(false);
  const pending = saving || refreshing;

  async function toggle() {
    setSaving(true);
    setFailed(false);
    try {
      const response = await fetch(
        `/api/users/${encodeURIComponent(handle)}/follow`,
        { method: isFollowing ? "DELETE" : "PUT" },
      );
      if (!response.ok) throw new Error();
      startRefresh(() => router.refresh());
    } catch {
      setFailed(true);
    } finally {
      setSaving(false);
    }
  }

  return (
    <Button
      size="sm"
      variant={isFollowing ? "secondary" : "primary"}
      className="shrink-0"
      disabled={pending}
      aria-pressed={isFollowing}
      aria-label={
        isFollowing
          ? `Deixar de seguir ${name}`
          : followsYou
            ? `Seguir ${name} de volta`
            : `Seguir ${name}`
      }
      title={isFollowing ? "Clique para deixar de seguir" : undefined}
      onClick={() => void toggle()}
    >
      {pending
        ? "Aguarde..."
        : failed
          ? "Tentar de novo"
          : isFollowing
            ? "Seguindo"
            : followsYou
              ? "Seguir de volta"
              : "Seguir"}
    </Button>
  );
}
