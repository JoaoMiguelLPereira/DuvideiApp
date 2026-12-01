import type { Metadata } from "next";
import { redirect } from "next/navigation";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { APP_NAME } from "@/lib/brand";
import { HOME_PATH } from "@/lib/routes";
import { getCurrentUser } from "@/lib/session";
import { hasChosenHandle } from "@/server/users";

import { HandleForm } from "./handle-form";

export const metadata: Metadata = { title: "Escolha seu @usuário" };

/**
 * Primeiro acesso de quem criou a conta pelo Google: o cadastro não pede nada,
 * então o @ é escolhido aqui, antes de entrar no site.
 */
export default async function BoasVindasPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");
  if (await hasChosenHandle(user.id)) redirect(HOME_PATH);

  const firstName = user.name.split(" ")[0] || user.name;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">Bem-vindo, {firstName}!</CardTitle>
        <CardDescription>
          Falta só escolher como as pessoas vão te encontrar no {APP_NAME}. Seu
          @ aparece no seu perfil público, nos documentos que você enviar e no
          feed.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <HandleForm suggestion={user.handle} />
        <p className="mt-6 text-xs leading-relaxed text-ink-400">
          O @ não muda depois, então escolha com calma. Seu nome veio do Google
          — a foto e a bio você ajusta quando quiser em Perfil.
        </p>
      </CardContent>
    </Card>
  );
}
