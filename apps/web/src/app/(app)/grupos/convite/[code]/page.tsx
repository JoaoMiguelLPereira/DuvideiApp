import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { inviteCodeSchema } from "@respondeaki/core";

import { buttonClass } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getCurrentUser } from "@/lib/session";
import { getGroupByInvite } from "@/server/groups";

import { JoinButton } from "./join-button";

export const metadata: Metadata = { title: "Convite para grupo de estudo" };

export default async function ConvitePage({ params }: { params: Promise<{ code: string }> }) {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const { code } = await params;
  const parsed = inviteCodeSchema.safeParse(code);
  const group = parsed.success ? await getGroupByInvite(parsed.data, user.id) : null;

  if (group?.isMember) redirect(`/grupos/${group.id}`);

  return (
    <div className="mx-auto max-w-md">
      <Card>
        <CardContent className="space-y-4 text-center">
          {group ? (
            <>
              <p className="text-sm text-ink-500">{group.ownerName} te chamou para o grupo</p>
              <h1 className="text-2xl font-semibold tracking-tight text-ink-900">{group.name}</h1>
              {group.subjectName ? <p className="text-sm text-ink-600">{group.subjectName}</p> : null}
              {group.description ? <p className="text-sm text-ink-600">{group.description}</p> : null}
              <p className="text-xs text-ink-400">
                {group.memberCount} {group.memberCount === 1 ? "pessoa" : "pessoas"} no grupo. Os membros veem seu
                nome e quanto você estudou na semana (dá para esconder depois).
              </p>
              <JoinButton code={code} />
            </>
          ) : (
            <>
              <h1 className="text-xl font-semibold text-ink-900">Convite inválido</h1>
              <p className="text-sm text-ink-600">
                Esse link não existe ou foi trocado pelo dono do grupo. Peça um link novo.
              </p>
              <Link href="/grupos" className={buttonClass("secondary", "sm")}>
                Ver meus grupos
              </Link>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
