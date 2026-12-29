import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentUser } from "@/lib/session";
import { listSubjectsForSelect } from "@/server/documents";
import { listMyGroups } from "@/server/groups";

import { CreateGroupForm, JoinGroupForm } from "./group-forms";
import { FocaEmpty } from "@/components/foca";

export const metadata: Metadata = { title: "Grupos de estudo" };

export default async function GruposPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const [groups, subjects] = await Promise.all([listMyGroups(user.id), listSubjectsForSelect(user.id)]);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div data-tour="grupos">
        <h1 className="text-2xl font-semibold tracking-tight text-ink-900">Grupos de estudo</h1>
        <p className="mt-1 text-sm text-ink-500">
          Estude junto com a galera: cada grupo tem um mural de mensagens, mostra quem está estudando agora e o
          ranking de horas da semana. Para chamar alguém, é só mandar o link do convite.
        </p>
      </div>

      <section aria-label="Meus grupos">
        {groups.length === 0 ? (
          <Card>
            <CardContent>
              <FocaEmpty mood="triste" className="py-2 text-ink-600">
                Você ainda não está em nenhum grupo. Crie um abaixo ou entre com o link que um amigo mandou.
              </FocaEmpty>
            </CardContent>
          </Card>
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2">
            {groups.map((group) => (
              <li key={group.id}>
                <Link
                  href={`/grupos/${group.id}`}
                  className="block h-full rounded-2xl bg-surface p-4 shadow-[0_1px_2px_rgba(21,22,26,0.04)] ring-1 ring-ink-200/80 transition-colors hover:bg-ink-50"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="min-w-0 truncate text-base font-semibold text-ink-900">{group.name}</p>
                    {group.role === "OWNER" ? <Badge variant="brand">dono</Badge> : null}
                  </div>
                  {group.subjectName ? <p className="mt-0.5 text-xs text-ink-500">{group.subjectName}</p> : null}
                  {group.description ? <p className="mt-2 line-clamp-2 text-sm text-ink-600">{group.description}</p> : null}
                  <p className="mt-3 text-xs text-ink-400">
                    {group.memberCount} {group.memberCount === 1 ? "pessoa" : "pessoas"}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Criar grupo</CardTitle>
            <CardDescription>Você vira o dono e recebe um link para convidar.</CardDescription>
          </CardHeader>
          <CardContent>
            <CreateGroupForm subjects={subjects.filter((subject) => subject.mine)} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Entrar num grupo</CardTitle>
            <CardDescription>Cole o link ou o código que te mandaram.</CardDescription>
          </CardHeader>
          <CardContent>
            <JoinGroupForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
