import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { DeleteDocumentButton } from "@/components/delete-document-button";
import { DocumentCard } from "@/components/document-card";
import { LibraryTabs } from "@/components/library-tabs";
import { buttonClass } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getCurrentUser } from "@/lib/session";
import { listMyDocuments } from "@/server/documents";

export const metadata: Metadata = { title: "Meus materiais" };

export default async function MeusMateriaisPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const documents = await listMyDocuments(user.id);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-ink-900">
          Biblioteca
        </h1>
        <p className="mt-1 text-sm text-ink-500">
          Os PDFs que você enviou. Daqui você pode excluir o que não quer mais
          na biblioteca.
        </p>
      </div>
      <LibraryTabs active="meus" />

      {documents.length === 0 ? (
        <Card>
          <CardContent className="py-14 text-center">
            <p className="text-base font-medium text-ink-800">
              Você ainda não enviou nenhum material
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-ink-500">
              Compartilhe uma prova, resumo ou lista e ela aparece aqui.
            </p>
            <Link href="/enviar" className={buttonClass("primary", "sm", "mt-5")}>
              Enviar PDF
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {documents.map((document) => (
            <div key={document.id} className="flex flex-col gap-2">
              <DocumentCard document={document} />
              <DeleteDocumentButton
                documentId={document.id}
                title={document.title}
                className="self-end"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
