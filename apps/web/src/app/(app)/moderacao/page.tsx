import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { reportReasonLabels, type ReportReasonValue } from "@respondeaki/core";

import { SectionTabs } from "@/components/section-tabs";
import { getCurrentUser, isModerator } from "@/lib/session";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { listOpenReports } from "@/server/documents";
import { listFeedback } from "@/server/feedback";
import { countOpenModerationTasks, listModerationTasks } from "@/server/moderation-tasks";

import { FeedbackList } from "./feedback-list";
import { ModerationQueue } from "./moderation-queue";
import { TaskList } from "./task-list";

export const metadata: Metadata = { title: "Moderação" };

const TABS = ["denuncias", "avaliacoes", "pendencias"] as const;
type Tab = (typeof TABS)[number];

const DESCRIPTIONS: Record<Tab, string> = {
  denuncias: "Denúncias abertas pela comunidade, na ordem em que chegaram.",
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
  const [reports, feedback, tasks, openTasks] = await Promise.all([
    listOpenReports(),
    tab === "avaliacoes" ? listFeedback() : null,
    tab === "pendencias" ? listModerationTasks() : null,
    countOpenModerationTasks(),
  ]);

  const tabs = [
    { href: "/moderacao", label: `Denúncias${reports.length ? ` (${reports.length})` : ""}` },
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
        <ModerationQueue
          reports={reports.map((report) => ({
            id: report.id,
            reason: reportReasonLabels[report.reason as ReportReasonValue] ?? report.reason,
            details: report.details,
            createdAt: report.createdAt.toISOString(),
            reporter: { name: report.reporter.name, handle: report.reporter.handle },
            document: report.document
              ? {
                  id: report.document.id,
                  title: report.document.title,
                  status: report.document.status,
                  subject: report.document.subject?.name ?? "—",
                  author: report.document.author?.name ?? "—",
                }
              : null,
          }))}
        />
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
