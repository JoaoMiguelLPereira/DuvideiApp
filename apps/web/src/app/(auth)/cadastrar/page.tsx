import type { Metadata } from "next";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { RegisterForm } from "./register-form";

export const metadata: Metadata = { title: "Criar conta" };

export default async function CadastrarPage({
  searchParams,
}: {
  searchParams: Promise<{ de?: string }>;
}) {
  const params = await searchParams;
  const redirectTo =
    typeof params.de === "string" && params.de.startsWith("/")
      ? params.de
      : "/painel";

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">Criar sua conta</CardTitle>
        <CardDescription>
          Leva menos de um minuto. Depois é só enviar seu primeiro PDF e
          começar a cronometrar.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <RegisterForm redirectTo={redirectTo} />
      </CardContent>
    </Card>
  );
}
