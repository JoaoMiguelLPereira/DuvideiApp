import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { formatHours } from "@respondeaki/core";

import { AffinityBadge } from "@/components/affinity-badge";
import { Avatar } from "@/components/avatar";
import { DocumentCard } from "@/components/document-card";
import { FollowButton } from "@/components/follow-button";
import { Heatmap } from "@/components/heatmap";
import { ProfileHighlights } from "@/components/profile-highlights";
import { SiteHeader } from "@/components/site-header";
import { SubjectDaysChart } from "@/components/subject-days-chart";
import { RankBadge } from "@/components/rank-badge";
import { Badge } from "@/components/ui/badge";
import { buttonClass } from "@/components/ui/button";
import { VerifiedBadge } from "@/components/premium-lock";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { APP_NAME } from "@/lib/brand";
import { getCurrentUser } from "@/lib/session";
import { formatDate } from "@/lib/utils";
import { affinityOf, getAffiliation } from "@/server/affinity";
import { getFollowState } from "@/server/follows";
import { listHighlights } from "@/server/highlights";
import { getPublicProfile } from "@/server/study";
import { ModerationPanel } from "@/components/moderation-panel";
import { BlockButton } from "@/components/block-button";
import { ReportButton } from "@/components/report-button";
import { ShareLinkButton } from "@/components/share-link-button";
import { hasBlocked } from "@/server/blocks";
import { findUserIdByHandle } from "@/server/reports";
import { getModerationPanel } from "@/server/sanctions";
import { StreakAvatarBadge, StreakFlame } from "@/components/streak-flame";
import { getStudyStreak } from "@/server/streak";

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
      `Perfil de estudo de ${profile.user.name} no ${APP_NAME}`,
    openGraph: {
      title,
      description: profile.user.bio ?? undefined,
      images: [`/u/${profile.user.handle}/opengraph-image`],
    },
  };
}

export default async function PublicProfilePage({ params }: { params: Params }) {
  const handle = (await params).handle.toLowerCase();
  const viewer = await getCurrentUser();
  const [profile, follow] = await Promise.all([
    getPublicProfile(handle),
    getFollowState(handle, viewer?.id ?? null),
  ]);
  if (!profile) notFound();

  const {
    user,
    summary,
    heatmap,
    topSubjects,
    recentDays,
    documents,
    publicSessionsCount,
  } = profile;

  // o @ da sessão é relido do banco a cada pedido (lib/auth.ts), então vale
  // como identidade aqui
  const isOwn = viewer?.handle === user.handle;
  const [highlights, moderation, profileUserId] = await Promise.all([
    listHighlights(user.handle),
    getModerationPanel(viewer, user.handle),
    findUserIdByHandle(user.handle),
  ]);
  const reportTargetId = viewer && !isOwn ? profileUserId : null;
  const streak = profileUserId
    ? await getStudyStreak(profileUserId)
    : { streak: 0, bestStreak: 0, litToday: false, week: [] };
  const blocked =
    viewer && reportTargetId ? await hasBlocked(viewer.id, reportTargetId) : false;
  const affinity = viewer
    ? affinityOf(await getAffiliation(viewer.id), user.affiliation, isOwn)
    : null;

  const counts = [
    {
      list: "seguidores",
      value: follow.followers,
      label: follow.followers === 1 ? "seguidor" : "seguidores",
    },
    { list: "seguindo", value: follow.following, label: "seguindo" },
  ];

  const stats = [
    { label: "Total estudado", value: formatHours(summary.totalSeconds) },
    { label: "Esta semana", value: formatHours(summary.weekSeconds) },
    { label: "Sessões públicas", value: String(publicSessionsCount) },
  ];

  return (
    <div className="min-h-dvh bg-ink-50">
      <SiteHeader />

      <main className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 sm:py-10">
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

            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="flex items-center gap-1.5 text-2xl font-semibold tracking-tight text-ink-900">
                  {user.name}
                  {user.verified ? <VerifiedBadge className="size-6" /> : null}
                </h1>
                <span className="text-sm text-ink-400">@{user.handle}</span>
                {follow.followsYou && !isOwn ? (
                  follow.isFollowing ? (
                    <Badge variant="brand">Amigos</Badge>
                  ) : (
                    <Badge>Segue você</Badge>
                  )
                ) : null}
                <AffinityBadge affinity={affinity} />
                {user.reputation > 0 ? (
                  <Badge variant="brand">★ {user.reputation}</Badge>
                ) : null}
                <RankBadge points={user.points} showPoints />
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

              {user.instagram ? (
                <a
                  href={`https://www.instagram.com/${user.instagram}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-link-700 hover:underline"
                >
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="size-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
                  </svg>
                  <span className="sr-only">Instagram: </span>@{user.instagram}
                </a>
              ) : null}

              <div className="mt-3 flex gap-4 text-sm text-ink-500">
                {counts.map((count) => {
                  const text = (
                    <>
                      <span className="font-semibold text-ink-900">
                        {count.value}
                      </span>{" "}
                      {count.label}
                    </>
                  );
                  // só o próprio usuário abre a lista de nomes
                  return isOwn ? (
                    <Link
                      key={count.list}
                      href={`/pessoas?lista=${count.list}`}
                      className="hover:underline"
                    >
                      {text}
                    </Link>
                  ) : (
                    <span key={count.list}>{text}</span>
                  );
                })}
              </div>

              <p className="mt-3 text-xs text-ink-400">
                Estudando no {APP_NAME} desde {formatDate(user.createdAt)}
              </p>
            </div>

            {isOwn ? (
              <div className="flex shrink-0 gap-2 max-sm:w-full">
                <ShareLinkButton
                  path={`/u/${encodeURIComponent(user.handle)}`}
                  title={`${user.name} (@${user.handle}) no ${APP_NAME}`}
                  variant="secondary"
                  className="max-sm:flex-1"
                />
              </div>
            ) : viewer ? (
              <div className="flex shrink-0 flex-wrap gap-2 max-sm:w-full">
                {blocked ? (
                  <BlockButton
                    handle={user.handle}
                    name={user.name}
                    initialBlocked
                  />
                ) : (
                  <>
                    <FollowButton
                      handle={user.handle}
                      name={user.name}
                      isFollowing={follow.isFollowing}
                      followsYou={follow.followsYou}
                      className="max-sm:flex-1"
                    />
                    <Link
                      href={`/mensagens/${encodeURIComponent(user.handle)}`}
                      className={buttonClass("secondary", "sm", "max-sm:flex-1")}
                    >
                      Mensagem
                    </Link>
                  </>
                )}
                <ShareLinkButton
                  path={`/u/${encodeURIComponent(user.handle)}`}
                  title={`${user.name} (@${user.handle}) no ${APP_NAME}`}
                  variant="secondary"
                />
              </div>
            ) : (
              <div className="flex shrink-0 flex-wrap gap-2 max-sm:w-full">
                <Link
                  href={`/entrar?de=${encodeURIComponent(`/u/${user.handle}`)}`}
                  className={buttonClass("primary", "sm", "max-sm:flex-1 shrink-0")}
                >
                  Seguir
                </Link>
                <ShareLinkButton
                  path={`/u/${encodeURIComponent(user.handle)}`}
                  title={`${user.name} (@${user.handle}) no ${APP_NAME}`}
                  variant="secondary"
                />
              </div>
            )}
          </CardContent>
          {reportTargetId ? (
            <div className="flex flex-wrap items-center justify-end gap-2 px-5 pb-3 sm:px-6">
              {blocked ? (
                <p className="mr-auto text-xs text-ink-500">
                  Você bloqueou @{user.handle}. Publicações e mensagens desta conta
                  ficam ocultas para você.
                </p>
              ) : (
                <BlockButton
                  handle={user.handle}
                  name={user.name}
                  initialBlocked={false}
                />
              )}
              <ReportButton targetType="USER" targetId={reportTargetId} />
            </div>
          ) : null}
        </Card>

        <div className="mt-6">
          <StreakFlame
            streak={streak.streak}
            bestStreak={streak.bestStreak}
            litToday={streak.litToday}
            week={streak.week}
            isOwn={isOwn}
            firstName={user.name.split(" ")[0] || user.name}
          />
        </div>

        {moderation ? <ModerationPanel panel={moderation} /> : null}

        <ProfileHighlights
          items={highlights}
          isOwn={isOwn}
          firstName={user.name.split(" ")[0]}
        />

        <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-4">
          {stats.map((stat) => (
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

        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Estudo nos últimos 7 dias</CardTitle>
          </CardHeader>
          <CardContent>
            <SubjectDaysChart
              series={recentDays.series}
              days={recentDays.days}
              emptyText={
                isOwn
                  ? "Nenhuma sessão pública nos últimos 7 dias. Sessões privadas não aparecem para os outros."
                  : `${user.name.split(" ")[0]} não tem sessões públicas nos últimos 7 dias.`
              }
            />
            <p className="mt-3 text-xs text-ink-400">
              Só sessões públicas ou postadas no feed.
            </p>
          </CardContent>
        </Card>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Atividade</CardTitle>
            </CardHeader>
            <CardContent>
              <Heatmap weeks={heatmap} />
              <p className="mt-3 text-xs text-ink-400">
                Últimas 17 semanas · só sessões públicas ou do feed.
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
