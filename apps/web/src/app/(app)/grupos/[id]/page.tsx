import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { formatDuration } from "@respondeaki/core";

import { Avatar } from "@/components/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentUser } from "@/lib/session";
import { listSubjectsForSelect } from "@/server/documents";
import { getGroupForMember } from "@/server/groups";

import { GroupSettings, InviteBox, MemberActions } from "./group-admin";
import { GroupWall } from "./group-wall";

export const metadata: Metadata = { title: "Grupo de estudo" };

export default async function GrupoPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const { id } = await params;
  const [group, subjects] = await Promise.all([getGroupForMember(id, user.id), listSubjectsForSelect(user.id)]);
  if (!group) notFound();

  const isOwner = group.me.role === "OWNER";
  const studyingNow = group.members.filter((member) => member.studyingNow);

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <Link href="/grupos" className="text-sm text-link-700 hover:underline">
          ← Meus grupos
        </Link>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-ink-900">{group.name}</h1>
        <p className="mt-1 text-sm text-ink-500">
          {group.subjectName ? `${group.subjectName} · ` : ""}
          {group.members.length} {group.members.length === 1 ? "pessoa" : "pessoas"}
        </p>
        {group.description ? <p className="mt-2 max-w-2xl text-sm text-ink-600">{group.description}</p> : null}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_22rem]">
        <Card className="order-2 lg:order-1">
          <CardHeader>
            <CardTitle>Mural</CardTitle>
            <CardDescription>Combinem horários, tirem dúvidas, mandem bora estudar.</CardDescription>
          </CardHeader>
          <CardContent>
            <GroupWall groupId={group.id} meId={user.id} isOwner={isOwner} messages={group.messages} />
          </CardContent>
        </Card>

        <div className="order-1 space-y-6 lg:order-2">
          <Card>
            <CardHeader>
              <CardTitle>Ranking dos últimos 7 dias</CardTitle>
              <CardDescription>
                {studyingNow.length > 0
                  ? `${studyingNow.map((member) => member.name.split(" ")[0]).join(", ")} ${studyingNow.length === 1 ? "está" : "estão"} estudando agora.`
                  : "Tempo do cronômetro de cada um."}
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-2">
              <ol className="divide-y divide-ink-100">
                {group.members.map((member, index) => (
                  <li key={member.id} className="flex items-center gap-3 py-2.5">
                    <span className="w-5 shrink-0 text-right text-xs tabular-nums text-ink-400">
                      {member.weekSeconds !== null ? `${index + 1}º` : "–"}
                    </span>
                    <Link href={`/u/${member.handle}`} className="relative shrink-0">
                      <Avatar src={member.avatarUrl} name={member.name} className="size-9 rounded-xl text-xs" />
                      {member.studyingNow ? (
                        <span
                          className="absolute -right-0.5 -bottom-0.5 size-3 rounded-full bg-emerald-500 ring-2 ring-surface"
                          title="Estudando agora"
                        />
                      ) : null}
                    </Link>
                    <div className="min-w-0 flex-1">
                      <p className="flex items-center gap-1.5 truncate text-sm font-medium text-ink-900">
                        <Link href={`/u/${member.handle}`} className="truncate hover:underline">
                          {member.name}
                        </Link>
                        {member.role === "OWNER" ? <Badge variant="brand">dono</Badge> : null}
                      </p>
                      <p className="text-xs text-ink-500">
                        {member.weekSeconds === null
                          ? "tempo escondido"
                          : member.weekSeconds > 0
                            ? formatDuration(member.weekSeconds)
                            : "ainda não estudou"}
                        {member.studyingNow ? " · estudando agora" : ""}
                      </p>
                    </div>
                    {isOwner && member.id !== user.id ? (
                      <MemberActions groupId={group.id} memberId={member.id} memberName={member.name} />
                    ) : null}
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Convidar</CardTitle>
              <CardDescription>Quem tiver o link entra no grupo.</CardDescription>
            </CardHeader>
            <CardContent>
              <InviteBox groupId={group.id} groupName={group.name} code={group.inviteCode} isOwner={isOwner} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Configurações</CardTitle>
            </CardHeader>
            <CardContent>
              <GroupSettings
                group={{
                  id: group.id,
                  name: group.name,
                  description: group.description,
                  subjectId: group.subjectId,
                }}
                isOwner={isOwner}
                shareStudyTime={group.me.shareStudyTime}
                memberCount={group.members.length}
                subjects={subjects.filter((subject) => subject.mine || subject.id === group.subjectId)}
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
