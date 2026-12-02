"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";

type Props = {
  documentId: string;
  initialLiked: boolean;
  initialSaved: boolean;
  initialLikes: number;
};

export function DocumentActions({
  documentId,
  initialLiked,
  initialSaved,
  initialLikes,
}: Props) {
  const router = useRouter();
  const [liked, setLiked] = useState(initialLiked);
  const [saved, setSaved] = useState(initialSaved);
  const [likes, setLikes] = useState(initialLikes);
  const [pending, setPending] = useState<"like" | "save" | null>(null);

  async function toggle(kind: "like" | "save") {
    setPending(kind);

    try {
      const response = await fetch(`/api/documents/${documentId}/${kind}`, {
        method: "POST",
      });
      const data = (await response.json().catch(() => null)) as {
        liked?: boolean;
        saved?: boolean;
        likesCount?: number;
        error?: string;
      } | null;

      if (!response.ok || !data) {
        throw new Error(data?.error ?? "Não foi possível atualizar.");
      }

      if (kind === "like") {
        setLiked(Boolean(data.liked));
        setLikes(data.likesCount ?? likes);
      } else {
        setSaved(Boolean(data.saved));
      }

      router.refresh();
    } catch {
      // mantém o estado; o erro não é bloqueante
    } finally {
      setPending(null);
    }
  }

  return (
    <div className="flex items-center gap-2">
      <Button
        variant={liked ? "primary" : "secondary"}
        size="sm"
        className="flex-1 sm:flex-none"
        disabled={pending !== null}
        onClick={() => toggle("like")}
      >
        {liked ? "❤" : "🤍"} {likes} {liked ? "curtido" : "curtir"}
      </Button>

      <Button
        variant={saved ? "primary" : "secondary"}
        size="sm"
        className="flex-1 sm:flex-none"
        disabled={pending !== null}
        onClick={() => toggle("save")}
      >
        {saved ? "✓" : "+"} {saved ? "salvo" : "salvar"}
      </Button>
    </div>
  );
}
