import type { Metadata } from "next";

import { reportTargetLabels } from "@respondeaki/core";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentUser } from "@/lib/session";
import { formatDateTime } from "@/lib/utils";
import { listMyReports } from "@/server/reports";

import { ReportForm } from "./report-form";

export const metadata: Metadata = { title: "Denunciar" };

const STATUS = {
  OPEN: { label: "em análise", variant: "warning" },
  REVIEWING: { label: "em análise", variant: "warning" },
  RESOLVED: { label: "resolvida", variant: "success" },
  DISMISSED: { label: "sem ação", variant: "neutral" },
} as const;

export default async function DenunciarPage() {
  const user = await getCurrentUser();
  const mine = user ? await listMyReports(user.id) : [];

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-ink-900">Denunciar</h1>
        <p className="mt-1 text-sm text-ink-500">
          Viu uma conta, publicação ou material que desrespeita os termos de uso? Conte para a
          moderação. Quem foi denunciado não fica sabendo quem denunciou.
        </p>
      </div>

      <Card>
        <CardContent>
          <ReportForm />
        </CardContent>
      </Card>

      <p className="text-sm text-ink-500">
        Para denunciar um comentário, use o link <strong className="font-medium">Denunciar</strong>{" "}
        embaixo dele. Publicações, materiais e perfis também têm esse link.
      </p>

      {mine.length > 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>Suas denúncias</CardTitle>
            <CardDescription>As últimas 20 e em que pé estão.</CardDescription>
          </CardHeader>
          <CardContent className="pt-1">
            <ul className="divide-y divide-ink-100">
              {mine.map((report) => (
                <li key={report.id} className="flex flex-wrap items-center gap-2 py-2.5 text-sm">
                  <Badge>{reportTargetLabels[report.targetType]}</Badge>
                  <span className="min-w-0 flex-1 text-ink-700">{report.reason}</span>
                  <span className="text-xs text-ink-400">{formatDateTime(report.createdAt)}</span>
                  <Badge variant={STATUS[report.status].variant}>{STATUS[report.status].label}</Badge>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
