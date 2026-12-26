import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import {
  FEED_POST_KIND_LABEL,
  FEED_POST_KINDS,
  formatHours,
  type FeedPostKind,
} from "@respondeaki/core";

import { Avatar } from "@/components/avatar";
import { DocumentCard } from "@/components/document-card";
import { Heatmap } from "@/components/heatmap";
import { VerifiedBadge } from "@/components/premium-lock";
import { ProfileHighlights } from "@/components/profile-highlights";
import { SubjectDaysChart } from "@/components/subject-days-chart";
import { RankBadge } from "@/components/rank-badge";
import { Badge } from "@/components/ui/badge";
import { buttonClass } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { APP_NAME } from "@/lib/brand";
import { getCurrentUser, isModerator } from "@/lib/session";
import { cn, formatDate } from "@/lib/utils";
import { listUserPosts } from "@/server/feed";
import { getFollowState } from "@/server/follows";
import { listHighlights } from "@/server/highlights";
import { getOwnProfileStats, getPublicProfile } from "@/server/study";
import { StreakAvatarBadge, StreakFlame } from "@/components/streak-flame";
import { getStudyStreak } from "@/server/streak";

import { FeedCard } from "../feed/feed-card";

export const metadata: Metadata = { title: "Meu perfil" };

/** ?tipo= na URL, em português, para cada tipo de publicação. */
const KIND_SLUG: Record<FeedPostKind, string> = {
  STUDY: "estudos",
  PROJECT: "projetos",
  RESEARCH: "pesquisas",
  EXTENSION: "extensao",
  QUESTION: "duvidas",
};

const KIND_PLURAL: Record<FeedPostKind, string> = {
  STUDY: "Estudos",
  PROJECT: "Projetos",
  RESEARCH: "Pesquisas",
  EXTENSION: "Extensão",
  QUESTION: "Dúvidas",
};

type SearchParams = Promise<{ tipo?: string | string[] }>;

export default async function MeuPerfilPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const viewer = await getCurrentUser();
  if (!viewer) redirect("/entrar");

  const tipo = (await searchParams).tipo;
  const kind = FEED_POST_KINDS.find((value) => KIND_SLUG[value] === tipo);

  const [profile, stats, follow, highlights, posts, streak] = await Promise.all([
    getPublicProfile(viewer.handle),
    getOwnProfileStats(viewer.id),
    getFollowState(viewer.handle, viewer.id),
    listHighlights(viewer.handle),
    listUserPosts({ authorId: viewer.id, viewerId: viewer.id, kind }),
    getStudyStreak(viewer.id),
  ]);
  if (!profile) notFound();

  const { user, documents } = profile;
  const { summary, heatmap, topSubjects, recentDays } = stats;
  const firstName = user.name.split(" ")[0] || user.name;

  const numbers = [
    { label: "Hoje", value: formatHours(summary.todaySeconds) },
    { label: "Esta semana", value: formatHours(summary.weekSeconds) },
    { label: "Publicações", value: String(posts.total) },
  ];

  const filters = [
    { href: "/perfil", label: "Tudo", count: posts.total, active: !kind },
    ...FEED_POST_KINDS.filter(
      (value) => (posts.counts[value] ?? 0) > 0 || value === kind,
    ).map((value) => ({
      href: `/perfil?tipo=${KIND_SLUG[value]}#publicacoes`,
      label: KIND_PLURAL[value],
      count: posts.counts[value] ?? 0,
      active: value === kind,
    })),
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <Card>
        <CardContent className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
          <div className="relative shrink-0 self-start">
            <Avatar
              src={user.image}
              name={user.name}
              className="size-16 rounded-2xl text-xl sm:size-20 sm:text-2xl"
            />
            <StreakAvatarBadge streak={streak.streak} litToday={streak.litToday} />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <h1 className="flex items-center gap-1.5 text-2xl font-semibold tracking-tight text-ink-900">
                {user.name}
                {user.verified ? <VerifiedBadge className="size-6" /> : null}
              </h1>
              <span className="text-sm text-ink-400">@{user.handle}</span>
              {user.reputation > 0 ? (
                <Badge variant="brand">★ {user.reputation}</Badge>
              ) : null}
              <RankBadge points={user.points} showPoints />
            </div>

            {user.institution || user.course ? (
              <p className="mt-1 text-sm text-ink-500">
                {[user.course, user.institution].filter(Boolean).join(" · ")}
              </p>
            ) : null}

            {user.bio ? (
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-600">
                {user.bio}
              </p>
            ) : (
              <p className="mt-3 text-sm text-ink-400">
                Sem bio ainda.{" "}
                <Link
                  href="/perfil/editar"
                  className="font-medium text-link-700 hover:underline"
                >
                  Escrever uma
                </Link>
              </p>
            )}

            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-500">
              <Link
                href="/pessoas?lista=seguidores"
                className="hover:underline"
              >
                <span className="font-semibold text-ink-900">
                  {follow.followers}
                </span>{" "}
                {follow.followers === 1 ? "seguidor" : "seguidores"}
              </Link>
              <Link href="/pessoas?lista=seguindo" className="hover:underline">
                <span className="font-semibold text-ink-900">
                  {follow.following}
                </span>{" "}
                seguindo
              </Link>
              {user.instagram ? (
                <a
                  href={`https://www.instagram.com/${user.instagram}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-link-700 hover:underline"
                >
                  @{user.instagram} no Instagram
                </a>
              ) : null}
            </div>

            <p className="mt-3 text-xs text-ink-400">
              Estudando no {APP_NAME} desde {formatDate(user.createdAt)}
            </p>
          </div>

          <div className="flex shrink-0 gap-2 max-sm:w-full">
            <Link
              href="/perfil/editar"
              className={buttonClass("primary", "sm", "max-sm:flex-1")}
            >
              Editar perfil
            </Link>
            <Link
              href={`/u/${user.handle}`}
              className={buttonClass("secondary", "sm", "max-sm:flex-1")}
            >
              Página pública
            </Link>
          </div>
        </CardContent>
      </Card>

      <StreakFlame
        streak={streak.streak}
        bestStreak={streak.bestStreak}
        litToday={streak.litToday}
        week={streak.week}
        isOwn
        firstName={firstName}
      />

      <ProfileHighlights items={highlights} isOwn firstName={firstName} />

      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        {numbers.map((stat) => (
          <Card key={stat.label}>
            <CardContent>
              <p className="text-[11px] font-medium uppercase tracking-wide text-ink-400 sm:text-xs">
                {stat.label}
              </p>
              <p className="mt-1.5 text-xl font-semibold tabular-nums text-ink-900 sm:mt-2 sm:text-2xl">
                {stat.value}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Seus últimos 7 dias</CardTitle>
          <CardDescription>
            Tudo o que você estudou, inclusive as sessões privadas. A página
            pública mostra só as públicas.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SubjectDaysChart
            series={recentDays.series}
            days={recentDays.days}
            emptyText="Nenhuma sessão nos últimos 7 dias. Use o cronômetro para começar a contar."
          />
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Atividade</CardTitle>
          </CardHeader>
          <CardContent>
            <Heatmap weeks={heatmap} />
            <p className="mt-3 text-xs text-ink-400">Últimas 17 semanas.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Matérias mais estudadas</CardTitle>
          </CardHeader>
          <CardContent>
            {topSubjects.length === 0 ? (
              <p className="py-4 text-sm text-ink-500">
                Nenhuma sessão com matéria ainda.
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

      <section id="publicacoes" className="scroll-mt-20 space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-lg font-semibold text-ink-900">
            Suas publicações
          </h2>
          <Link
            href="/feed"
            className="text-sm font-medium text-link-700 hover:underline"
          >
            Publicar no feed →
          </Link>
        </div>

        {posts.total > 0 ? (
          <nav aria-label="Tipo de publicação" className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <Link
                key={filter.label}
                href={filter.href}
                aria-current={filter.active ? "page" : undefined}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
                  filter.active
                    ? "bg-ink-900 text-surface"
                    : "bg-surface text-ink-600 ring-1 ring-ink-200 hover:bg-ink-100",
                )}
              >
                {filter.label}
                <span
                  className={cn(
                    "ml-1.5 text-xs",
                    filter.active ? "text-surface/70" : "text-ink-400",
                  )}
                >
                  {filter.count}
                </span>
              </Link>
            ))}
          </nav>
        ) : null}

        {posts.items.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-sm text-ink-500">
              {kind
                ? `Nenhuma publicação de ${FEED_POST_KIND_LABEL[kind].toLowerCase()} ainda.`
                : "Você ainda não publicou nada. Estudos, projetos, pesquisas e dúvidas que você postar no feed aparecem aqui."}
            </CardContent>
          </Card>
        ) : (
          <div className="mx-auto max-w-2xl space-y-4">
            {posts.items.map((item) => (
              <FeedCard
                key={item.id}
                item={item}
                isOwn
                canDelete={item.author.id === viewer.id || isModerator(viewer)}
              />
            ))}
          </div>
        )}
      </section>

      <Card>
        <CardHeader>
          <CardTitle>Materiais enviados</CardTitle>
        </CardHeader>
        <CardContent>
          {documents.length === 0 ? (
            <p className="py-4 text-sm text-ink-500">
              Nenhum material aprovado ainda.{" "}
              <Link
                href="/enviar"
                className="font-medium text-link-700 hover:underline"
              >
                Enviar um PDF
              </Link>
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
    </div>
  );
}
