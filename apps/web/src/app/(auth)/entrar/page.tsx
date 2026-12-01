import type { Metadata } from "next";

import { GoogleButton } from "@/components/google-button";
import { OAuthErrorNotice } from "@/components/oauth-error-notice";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import { googleEnabled } from "@/lib/auth";
import { APP_NAME } from "@/lib/brand";
import { HOME_PATH } from "@/lib/routes";

import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Entrar" };

export default async function EntrarPage({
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
        <CardTitle className="text-xl">Entrar no {APP_NAME}</CardTitle>
        <CardDescription>
          Acesse sua biblioteca, seu cronômetro e as dúvidas da turma.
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
            <GoogleButton redirectTo={redirectTo} />
            <div className="mt-6 flex items-center gap-3 text-xs font-medium uppercase tracking-wide text-ink-400">
              <span className="h-px flex-1 bg-ink-100" />
              ou
              <span className="h-px flex-1 bg-ink-100" />
            </div>
          </div>
        ) : null}
        <LoginForm redirectTo={redirectTo} />
      </CardContent>
    </Card>
  );
}
