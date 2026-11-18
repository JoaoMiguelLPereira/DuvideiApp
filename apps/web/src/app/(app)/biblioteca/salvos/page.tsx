import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { DocumentCard } from "@/components/document-card";
import { buttonClass } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getCurrentUser } from "@/lib/session";
import { listSavedDocuments } from "@/server/documents";

export const metadata: Metadata = { title: "Meus salvos" };

export default async function SalvosPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const documents = await listSavedDocuments(user.id);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-ink-900">
            Meus salvos
          </h1>
          <p className="mt-1 text-sm text-ink-500">
            Materiais que você salvou para estudar depois.
          </p>
        </div>
        <Link href="/biblioteca" className={buttonClass("secondary", "sm")}>
          Ver biblioteca completa
        </Link>
      </div>

      {documents.length === 0 ? (
        <Card>
          <CardContent className="py-14 text-center">
            <p className="text-base font-medium text-ink-800">
              Nada salvo ainda
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-ink-500">
              Na página de um material, clique em “Salvar” para guardá-lo aqui
              e encontrá-lo rapidamente depois.
            </p>
            <Link
              href="/biblioteca"
              className={buttonClass("primary", "sm", "mt-5")}
            >
              Explorar a biblioteca
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {documents.map((document) => (
            <DocumentCard key={document.id} document={document} />
          ))}
        </div>
      )}
    </div>
  );
}
