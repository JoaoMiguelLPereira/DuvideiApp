import type { Metadata } from "next";
import Link from "next/link";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { GoogleButton } from "@/components/google-button";
import { OAuthErrorNotice } from "@/components/oauth-error-notice";
import { googleEnabled } from "@/lib/auth";
import { HOME_PATH } from "@/lib/routes";

import { RegisterForm } from "./register-form";

export const metadata: Metadata = { title: "Criar conta" };

export default async function CadastrarPage({
  searchParams,
}: {
  searchParams: Promise<{ de?: string; error?: string }>;
}) {
  const params = await searchParams;
  const redirectTo =
    typeof params.de === "string" && params.de.startsWith("/")
      ? params.de
      : HOME_PATH;
  // o Auth.js devolve ?error=<CODE> quando algo dá errado no Google
  const oauthError = typeof params.error === "string" ? params.error : null;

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
        {oauthError ? (
          <div className="mb-6">
            <OAuthErrorNotice code={oauthError} />
          </div>
        ) : null}
        {googleEnabled() ? (
          <div className="mb-6">
            <GoogleButton
              redirectTo={redirectTo}
              label="Cadastrar com Google"
            />
            <div className="mt-6 flex items-center gap-3 text-xs font-medium uppercase tracking-wide text-ink-400">
              <span className="h-px flex-1 bg-ink-100" />
              ou
              <span className="h-px flex-1 bg-ink-100" />
            </div>
          </div>
        ) : null}
        <RegisterForm redirectTo={redirectTo} />

        <p className="mt-6 text-xs leading-relaxed text-ink-400">
          Ao criar a conta, inclusive com o Google, você concorda com os{" "}
          <Link href="/termos" className="underline hover:text-ink-600">
            Termos de Uso
          </Link>{" "}
          e a{" "}
          <Link href="/privacidade" className="underline hover:text-ink-600">
            Política de Privacidade
          </Link>
          , e em compartilhar apenas material que tem direito de divulgar.
        </p>
      </CardContent>
    </Card>
  );
}
