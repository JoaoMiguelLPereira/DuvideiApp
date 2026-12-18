"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { Button } from "@/components/ui/button";

import { hapticLight } from "@/lib/haptics";
import { cn } from "@/lib/utils";

type Props = {
  handle: string;
  name: string;
  isFollowing: boolean;
  /**
   * a pessoa já segue quem está vendo: o botão vira "Seguir de volta" e,
   * quando os dois se seguem, "Amigos"
   */
  followsYou?: boolean;
  className?: string;
};

export function FollowButton({
  handle,
  name,
  isFollowing,
  followsYou = false,
  className,
}: Props) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [refreshing, startRefresh] = useTransition();
  const [failed, setFailed] = useState(false);
  const pending = saving || refreshing;

  async function toggle() {
    hapticLight();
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
      className={cn("shrink-0", className)}
      disabled={pending}
      aria-pressed={isFollowing}
      aria-label={
        isFollowing
          ? followsYou
            ? `Vocês são amigos. Deixar de seguir ${name}`
            : `Deixar de seguir ${name}`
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
            ? followsYou
              ? "Amigos"
              : "Seguindo"
            : followsYou
              ? "Seguir de volta"
              : "Seguir"}
    </Button>
  );
}
