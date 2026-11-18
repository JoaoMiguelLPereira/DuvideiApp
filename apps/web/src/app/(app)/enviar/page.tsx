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
          {subjects.length === 0 ? (
            <p className="text-sm text-ink-500">
              O catálogo de matérias está vazio. Rode{" "}
              <code className="rounded bg-ink-100 px-1.5 py-0.5 text-xs">
                pnpm db:seed
              </code>{" "}
              para carregar as instituições e cursos de exemplo.
            </p>
          ) : (
            <UploadForm
              subjects={subjects}
              maxSizeMb={MAX_PDF_SIZE_MB}
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
