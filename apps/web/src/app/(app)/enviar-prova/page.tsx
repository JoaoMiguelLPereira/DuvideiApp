import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { LibraryTabs } from "@/components/library-tabs";
import { Badge, type BadgeVariant } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getCurrentUser } from "@/lib/session";
import { formatDate } from "@/lib/utils";
import {
  EXAM_FILE_MAX_MB,
  EXAM_MAX_FILES,
  listMyExamSubmissions,
  STATUS_LABEL,
} from "@/server/exam-submissions";

import { ExamSubmissionForm } from "./exam-submission-form";

export const metadata: Metadata = { title: "Mandar prova anterior" };
export const dynamic = "force-dynamic";

const STATUS_VARIANT: Record<keyof typeof STATUS_LABEL, BadgeVariant> = {
  PENDING: "neutral",
  IN_REVIEW: "warning",
  PUBLISHED: "success",
  REJECTED: "danger",
};

export default async function EnviarProvaPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const mine = await listMyExamSubmissions(user.id);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-ink-900">Biblioteca</h1>
        <p className="mt-1 text-sm text-ink-500">
          Tem uma prova antiga? Manda pra gente: a equipe resolve, monta o gabarito e
          publica no site para todo mundo treinar.
        </p>
      </div>
      <LibraryTabs active="prova" />

      <Card className="max-w-3xl">
        <CardHeader>
          <CardTitle>Mandar prova anterior</CardTitle>
          <CardDescription>
            O envio vai só para a equipe do Fokar, não aparece na biblioteca. Pode ser PDF
            ou foto (até {EXAM_MAX_FILES} arquivos de {EXAM_FILE_MAX_MB} MB). Se tiver o
            gabarito, manda junto.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ExamSubmissionForm maxFiles={EXAM_MAX_FILES} maxSizeMb={EXAM_FILE_MAX_MB} />
        </CardContent>
      </Card>

      <Card className="max-w-3xl">
        <CardHeader>
          <CardTitle>Minhas provas enviadas</CardTitle>
        </CardHeader>
        <CardContent className="pt-2">
          {mine.length === 0 ? (
            <p className="py-4 text-sm text-ink-500">Você ainda não mandou nenhuma prova.</p>
          ) : (
            <ul className="divide-y divide-ink-100">
              {mine.map((item) => (
                <li key={item.id} className="space-y-1 py-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-ink-800">
                        {item.courseName} · {item.examLabel}
                      </p>
                      <p className="text-xs text-ink-400">
                        {item.institution} · enviada em {formatDate(item.createdAt)}
                        {item.hasAnswerKey ? " · com gabarito" : ""}
                      </p>
                    </div>
                    <Badge variant={STATUS_VARIANT[item.status]}>{STATUS_LABEL[item.status]}</Badge>
                  </div>
                  {item.adminNote ? (
                    <p className="whitespace-pre-wrap rounded-lg bg-ink-50 px-3 py-2 text-xs text-ink-600">
                      <span className="font-medium">Equipe:</span> {item.adminNote}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
