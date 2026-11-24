import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { MAX_PDF_SIZE_MB } from "@respondeaki/core";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getCurrentUser } from "@/lib/session";
import { listSubjectsForSelect } from "@/server/documents";

import { UploadForm } from "./upload-form";

export const metadata: Metadata = { title: "Enviar PDF" };

export default async function EnviarPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const subjects = await listSubjectsForSelect();

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-ink-900">
          Enviar material
        </h1>
        <p className="mt-1 text-sm text-ink-500">
          Compartilhe uma prova, resumo ou lista. Quanto melhor a descrição,
          mais gente encontra.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Dados do documento</CardTitle>
          <CardDescription>
            O arquivo é enviado direto para o storage e validado no servidor
            (assinatura PDF, tamanho e páginas). Arquivos repetidos na mesma
            matéria são bloqueados.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <UploadForm
            subjects={subjects.map((subject) => ({
              id: subject.id,
              name: subject.name,
              code: subject.code,
              course: subject.course.name,
            }))}
            maxSizeMb={MAX_PDF_SIZE_MB}
          />
        </CardContent>
      </Card>
    </div>
  );
}
