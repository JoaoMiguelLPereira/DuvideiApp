import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { Card, CardContent } from "@/components/ui/card";
import { safeInternalPath } from "@/lib/routes";
import { getCurrentUser } from "@/lib/session";

import { FeedbackForm } from "./feedback-form";

export const metadata: Metadata = { title: "Avaliar o site" };

export default async function AvaliarPage({ searchParams }: { searchParams: Promise<{ de?: string }> }) {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");
  const { de } = await searchParams;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-ink-900">O que pode melhorar?</h1>
        <p className="mt-1 text-sm text-ink-500">
          Sua avaliação vai direto para quem faz o site. Elogio, crítica, erro ou ideia: tudo ajuda.
        </p>
      </div>
      <Card>
        <CardContent>
          <FeedbackForm page={typeof de === "string" ? safeInternalPath(de.slice(0, 200), "") || null : null} />
        </CardContent>
      </Card>
    </div>
  );
}
