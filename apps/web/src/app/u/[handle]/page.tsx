import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { formatHours } from "@respondeaki/core";

import { DocumentCard } from "@/components/document-card";
import { Heatmap } from "@/components/heatmap";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";
import { getPublicProfile } from "@/server/study";

type Params = Promise<{ handle: string }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { handle } = await params;
  const profile = await getPublicProfile(handle.toLowerCase());

  if (!profile) return { title: "Perfil não encontrado" };

  const title = `${profile.user.name} (@${profile.user.handle})`;

  return {
    title,
    description:
      profile.user.bio ??
      `Perfil de estudo de ${profile.user.name} no RespondeAki`,
    openGraph: {
      title,
      description: profile.user.bio ?? undefined,
      images: [`/u/${profile.user.handle}/opengraph-image`],
    },
  };
}

export default async function PublicProfilePage({ params }: { params: Params }) {
  const { handle } = await params;
  const profile = await getPublicProfile(handle.toLowerCase());
  if (!profile) notFound();

  const { user, summary, heatmap, topSubjects, documents, publicSessionsCount } =
    profile;

  const stats = [
    { label: "Total estudado", value: formatHours(summary.totalSeconds) },
    {
      label: "Sequência",
      value: `${summary.streak} ${summary.streak === 1 ? "dia" : "dias"}`,
    },
    { label: "Esta semana", value: formatHours(summary.weekSeconds) },
    { label: "Sessões públicas", value: String(publicSessionsCount) },
  ];

  const initials = user.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="min-h-dvh bg-ink-50">
      <SiteHeader />

      <main className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
        <Card>
          <CardContent className="flex flex-col gap-6 sm:flex-row sm:items-start">
            <div className="grid size-20 shrink-0 place-items-center rounded-2xl bg-brand-600 text-2xl font-bold text-white">
              {initials}
            </div>

            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl font-semibold tracking-tight text-ink-900">
                  {user.name}
                </h1>
                <span className="text-sm text-ink-400">@{user.handle}</span>
                {user.reputation > 0 ? (
                  <Badge variant="brand">★ {user.reputation}</Badge>
                ) : null}
              </div>

              {(user.institution || user.course) && (
                <p className="mt-1 text-sm text-ink-500">
                  {[user.course, user.institution].filter(Boolean).join(" · ")}
                </p>
              )}

              {user.bio ? (
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-600">
                  {user.bio}
                </p>
              ) : null}

              <p className="mt-3 text-xs text-ink-400">
                Estudando no RespondeAki desde {formatDate(user.createdAt)}
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.label}>
              <CardContent>
                <p className="text-xs font-medium uppercase tracking-wide text-ink-400">
                  {stat.label}
                </p>
                <p className="mt-2 text-2xl font-semibold text-ink-900">
                  {stat.value}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Atividade</CardTitle>
            </CardHeader>
            <CardContent>
              <Heatmap weeks={heatmap} />
              <p className="mt-3 text-xs text-ink-400">
                Últimas 17 semanas · só sessões públicas.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Matérias mais estudadas</CardTitle>
            </CardHeader>
            <CardContent>
              {topSubjects.length === 0 ? (
                <p className="py-4 text-sm text-ink-500">
                  Nenhuma sessão pública com matéria ainda.
                </p>
              ) : (
                <ul className="space-y-3">
                  {topSubjects.map((subject) => (
                    <li key={subject.subjectId}>
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium text-ink-800">
                          {subject.name}
                        </span>
                        <span className="text-ink-500">
                          {formatHours(subject.seconds)}
                        </span>
                      </div>
                      <div className="mt-1 h-1.5 rounded-full bg-ink-100">
                        <div
                          className="h-full rounded-full bg-brand-500"
                          style={{
                            width: `${Math.min(100, (subject.seconds / (topSubjects[0].seconds || 1)) * 100)}%`,
                          }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Materiais enviados</CardTitle>
          </CardHeader>
          <CardContent>
            {documents.length === 0 ? (
              <p className="py-4 text-sm text-ink-500">
                Nenhum material aprovado por enquanto.
              </p>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {documents.map((document) => (
                  <DocumentCard key={document.id} document={document} />
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
