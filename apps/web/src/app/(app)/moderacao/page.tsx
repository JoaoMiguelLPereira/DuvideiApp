import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { reportReasonLabels, type ReportReasonValue } from "@respondeaki/core";

import { getCurrentUser, isModerator } from "@/lib/session";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { listOpenReports } from "@/server/documents";
import { listFeedback } from "@/server/feedback";

import { FeedbackList } from "./feedback-list";

import { ModerationQueue } from "./moderation-queue";

export const metadata: Metadata = { title: "Moderação" };

export default async function ModeracaoPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");
  if (!isModerator(user)) redirect("/biblioteca");

  const [reports, feedback] = await Promise.all([listOpenReports(), listFeedback()]);

  const items = reports.map((report) => ({
    id: report.id,
    reason: reportReasonLabels[report.reason as ReportReasonValue] ?? report.reason,
    details: report.details,
    createdAt: report.createdAt.toISOString(),
    reporter: {
      name: report.reporter.name,
      handle: report.reporter.handle,
    },
    document: report.document
      ? {
          id: report.document.id,
          title: report.document.title,
          status: report.document.status,
          subject: report.document.subject?.name ?? "—",
          author: report.document.author?.name ?? "—",
        }
      : null,
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-ink-900">
          Moderação
        </h1>
        <p className="mt-1 text-sm text-ink-500">
          Denúncias abertas pela comunidade, na ordem em que chegaram.
        </p>
      </div>

      <ModerationQueue reports={items} />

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
    </div>
  );
}
