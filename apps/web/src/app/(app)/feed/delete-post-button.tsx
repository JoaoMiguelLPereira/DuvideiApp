"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";

export function DeletePostButton({ postId }: { postId: string }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function remove() {
    if (!window.confirm("Apagar esta publicação? Não dá para desfazer.")) return;

    setPending(true);
    try {
      const response = await fetch(`/api/feed/${postId}`, { method: "DELETE" });
      if (!response.ok) throw new Error();
      router.refresh();
    } catch {
      window.alert("Não foi possível apagar. Tente de novo.");
      setPending(false);
    }
  }

  return (
    <Button
      size="sm"
      variant="ghost"
      disabled={pending}
      onClick={() => void remove()}
    >
      {pending ? "Apagando..." : "Apagar"}
    </Button>
  );
}
