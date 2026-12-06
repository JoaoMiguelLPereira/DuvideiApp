"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Alert } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { messageOf, sendJson } from "@/lib/send-json";

export function PremiumTrial({ days }: { days: number }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function start() {
    setPending(true);
    setError(null);
    try {
      await sendJson("/api/premium/trial", "POST", {});
      router.refresh();
    } catch (requestError) {
      setError(messageOf(requestError));
      setPending(false);
    }
  }

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-amber-300 bg-gradient-to-br from-amber-50 to-orange-50 p-5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-base font-semibold text-ink-900">
          🎁 Teste o premium grátis por {days} dias
        </p>
        <p className="mt-1 text-sm text-ink-600">
          Sem cartão e sem cobrança no fim: depois dos {days} dias, sua conta volta ao
          plano grátis sozinha. Vale uma vez por conta.
        </p>
        {error ? (
          <div className="mt-3">
            <Alert tone="error">{error}</Alert>
          </div>
        ) : null}
      </div>
      <Button type="button" onClick={start} disabled={pending} className="shrink-0">
        {pending ? "Ativando…" : "Começar teste grátis"}
      </Button>
    </div>
  );
}
