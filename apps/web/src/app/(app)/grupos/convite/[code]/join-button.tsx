"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Alert } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { messageOf, sendJson } from "@/lib/send-json";

export function JoinButton({ code }: { code: string }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function join() {
    setPending(true);
    setError(null);
    try {
      const group = await sendJson<{ id: string }>("/api/groups/join", "POST", { code });
      router.push(`/grupos/${group.id}`);
    } catch (requestError) {
      setError(messageOf(requestError));
      setPending(false);
    }
  }

  return (
    <div className="space-y-3">
      {error ? <Alert tone="error">{error}</Alert> : null}
      <Button onClick={() => void join()} disabled={pending} className="w-full">
        {pending ? "Entrando..." : "Entrar no grupo"}
      </Button>
    </div>
  );
}
