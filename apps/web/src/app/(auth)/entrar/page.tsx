import type { Metadata } from "next";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import { APP_NAME } from "@/lib/brand";
import { HOME_PATH } from "@/lib/routes";

import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Entrar" };

export default async function EntrarPage({
  searchParams,
}: {
  searchParams: Promise<{ de?: string }>;
}) {
  const params = await searchParams;
  const redirectTo =
    typeof params.de === "string" && params.de.startsWith("/")
      ? params.de
      : HOME_PATH;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">Entrar no {APP_NAME}</CardTitle>
        <CardDescription>
          Acesse sua biblioteca, seu cronômetro e as dúvidas da turma.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <LoginForm redirectTo={redirectTo} />
      </CardContent>
    </Card>
  );
}
