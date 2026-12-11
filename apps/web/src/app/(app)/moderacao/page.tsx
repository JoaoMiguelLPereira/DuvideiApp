import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { SectionTabs } from "@/components/section-tabs";
import { getCurrentUser, isAdmin, isModerator } from "@/lib/session";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { listFeedback } from "@/server/feedback";
import { countOpenModerationTasks, listModerationTasks } from "@/server/moderation-tasks";
import { listReportQueue } from "@/server/reports";
import { countOpenDeletionRequests, listOpenDeletionRequests } from "@/server/sanctions";

import { DeletionRequests } from "./deletion-requests";

import { FeedbackList } from "./feedback-list";
import { ModerationQueue } from "./moderation-queue";
import { TaskList } from "./task-list";

export const metadata: Metadata = { title: "Moderação" };

const TABS = ["denuncias", "exclusoes", "avaliacoes", "pendencias"] as const;
type Tab = (typeof TABS)[number];

const DESCRIPTIONS: Record<Tab, string> = {
  denuncias: "Denúncias abertas pela comunidade, na ordem em que chegaram.",
  exclusoes: "Pedidos dos moderadores para excluir contas. Só administradores decidem.",
  avaliacoes: "O que a galera acha que pode melhorar no site.",
  pendencias: "O que falta a equipe fazer. Marque quando resolver.",
};

export default async function ModeracaoPage({
  searchParams,
}: {
  searchParams: Promise<{ aba?: string }>;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");
  if (!isModerator(user)) redirect("/biblioteca");

  const { aba } = await searchParams;
  const tab: Tab = TABS.includes(aba as Tab) ? (aba as Tab) : "denuncias";

  // só a aba aberta carrega a lista inteira; as outras entram só na contagem
  const [reports, feedback, tasks, openTasks, deletions, openDeletions] = await Promise.all([
    listReportQueue(),
    tab === "avaliacoes" ? listFeedback() : null,
    tab === "pendencias" ? listModerationTasks() : null,
    countOpenModerationTasks(),
    tab === "exclusoes" ? listOpenDeletionRequests() : null,
    countOpenDeletionRequests(),
  ]);

  const tabs = [
    { href: "/moderacao", label: `Denúncias${reports.length ? ` (${reports.length})` : ""}` },
    { href: "/moderacao?aba=exclusoes", label: `Exclusões${openDeletions ? ` (${openDeletions})` : ""}` },
    { href: "/moderacao?aba=avaliacoes", label: "Avaliações" },
    { href: "/moderacao?aba=pendencias", label: `Pendências${openTasks ? ` (${openTasks})` : ""}` },
  ];
  const current = tab === "denuncias" ? "/moderacao" : `/moderacao?aba=${tab}`;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-ink-900">Moderação</h1>
        <p className="mt-1 text-sm text-ink-500">{DESCRIPTIONS[tab]}</p>
      </div>

      <SectionTabs items={tabs} current={current} label="Seções da moderação" />

      {tab === "denuncias" ? (
        <ModerationQueue reports={reports} />
      ) : null}

      {deletions ? (
        <Card>
          <CardHeader>
            <CardTitle>Pedidos de exclusão</CardTitle>
            <CardDescription>
              Moderadores pedem pelo perfil da pessoa; a conta só é excluída quando um admin aprova.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-1">
            <DeletionRequests items={deletions} canDecide={isAdmin(user)} />
          </CardContent>
        </Card>
      ) : null}

      {feedback ? (
        <Card>
          <CardHeader>
            <CardTitle>Avaliações do site</CardTitle>
            <CardDescription>
              {feedback.total === 0
                ? "O que a galera acha que pode melhorar."
                : `${feedback.total} ${feedback.total === 1 ? "avaliação" : "avaliações"} · nota média ${(feedback.average ?? 0).toFixed(1).replace(".", ",")} de 5`}
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-1">
            <FeedbackList items={feedback.items} />
          </CardContent>
        </Card>
      ) : null}

      {tasks ? (
        <Card>
          <CardHeader>
            <CardTitle>Pendências</CardTitle>
            <CardDescription>
              {openTasks === 0
                ? "Tudo em dia."
                : `${openTasks} ${openTasks === 1 ? "aberta" : "abertas"}`}
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-1">
            <TaskList items={tasks} />
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
