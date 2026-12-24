import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { Bookcase } from "@/components/bookcase";
import { LibraryTabs } from "@/components/library-tabs";
import { ViewSwitch } from "@/components/view-switch";
import { buttonClass } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getCurrentUser } from "@/lib/session";
import { listShelfBooks } from "@/server/documents";

export const metadata: Metadata = { title: "Estante" };

export default async function EstantePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const books = await listShelfBooks(user.id);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-ink-900">
          Biblioteca
        </h1>
        <p className="mt-1 text-sm text-ink-500">
          Todos os materiais da comunidade numa estante só. Toque numa lombada
          para ver a capa e use a lupa para pesquisar.
        </p>
      </div>
      <LibraryTabs active="materiais" />
      <ViewSwitch to="2d" />

      {books.length === 0 ? (
        <Card>
          <CardContent className="py-14 text-center">
            <p className="text-base font-medium text-ink-800">
              A estante ainda está vazia
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-ink-500">
              Envie uma prova, resumo ou lista para colocar o primeiro livro na
              prateleira.
            </p>
            <Link href="/enviar" className={buttonClass("primary", "sm", "mt-5")}>
              Enviar PDF
            </Link>
          </CardContent>
        </Card>
      ) : (
        <Bookcase books={books} />
      )}
    </div>
  );
}
