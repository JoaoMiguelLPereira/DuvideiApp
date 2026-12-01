import type { Metadata } from "next";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FORGOT_PASSWORD_PATH } from "@/lib/routes";

import { ResetForm } from "./reset-form";

export const metadata: Metadata = { title: "Redefinir senha" };

export default async function RedefinirSenhaPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;

  if (typeof token !== "string" || token.length < 20) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Link inválido</CardTitle>
          <CardDescription>
            Este link não está completo. Peça um novo para redefinir sua senha.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center">
          <a
            href={FORGOT_PASSWORD_PATH}
            className="font-medium text-link-700 hover:underline"
          >
            Pedir novo link
          </a>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">Escolha uma nova senha</CardTitle>
        <CardDescription>
          Use ao menos 8 caracteres, com letras e números.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResetForm token={token} />
      </CardContent>
    </Card>
  );
}
