import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { RateLimitNotice } from "@/components/rate-limit-notice";
import { Card, CardContent } from "@/components/ui/card";
import { calculo1, calculo1Total } from "@/content/calculo-1";
import { APP_NAME } from "@/lib/brand";
import { exerciseTopicPath } from "@/lib/content-paths";
import { checkMaterialRateLimit } from "@/lib/material-guard";
import { getCurrentUser } from "@/lib/session";

export const metadata: Metadata = { title: "Cálculo 1 resolvido" };

export default async function ExerciciosPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const limit = await checkMaterialRateLimit(user.id);
  if (!limit.allowed) {
    return (
      <RateLimitNotice
        retryAfterSeconds={limit.retryAfterSeconds}
        backHref="/biblioteca"
        backLabel="Voltar para a biblioteca"
      />
    );
  }

  return (
    <>
      <div>
        <Link
          href="/biblioteca"
          prefetch={false}
          className="text-sm font-medium text-link-700 hover:underline"
        >
          ← Biblioteca
        </Link>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-ink-900">
          Cálculo 1 resolvido
        </h1>
        <p className="mt-1 text-sm text-ink-500">
          {calculo1Total} questões originais do {APP_NAME}, com resolução passo a
          passo, na ordem em que os temas aparecem no curso.
        </p>
      </div>

      <ol className="grid gap-4 sm:grid-cols-2">
        {calculo1.map((topic, index) => (
          <li key={topic.slug}>
            <Link href={exerciseTopicPath(user.id, topic.slug)} prefetch={false}>
              <Card className="h-full transition-shadow hover:shadow-md">
                <CardContent>
                  <p className="text-xs font-medium text-ink-400">
                    Tema {index + 1} · {topic.exercises.length} questões
                  </p>
                  <h2 className="mt-1 text-base font-semibold text-ink-900">
                    {topic.title}
                  </h2>
                  <p className="mt-1 text-sm text-ink-500">{topic.summary}</p>
                </CardContent>
              </Card>
            </Link>
          </li>
        ))}
      </ol>
    </>
  );
}
