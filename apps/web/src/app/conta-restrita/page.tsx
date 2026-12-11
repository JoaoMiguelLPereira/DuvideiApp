import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { logoutAction } from "@/app/actions/auth";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { HOME_PATH } from "@/lib/routes";
import { getCurrentUser } from "@/lib/session";
import { formatSanctionUntil, getSanctionState } from "@/server/publish-guard";

export const metadata: Metadata = {
  title: "Conta restrita",
  robots: { index: false, follow: false },
};

/** Para onde o layout do app manda quem foi restringido pela moderação. */
export default async function ContaRestritaPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");
  const sanction = await getSanctionState(user.id);
  // prazo acabou (ou foi retirada): volta para o site
  if (!sanction.restrictedUntil) redirect(HOME_PATH);

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-ink-50 px-6 text-center">
      <Logo />
      <div className="max-w-md space-y-3">
        <h1 className="text-2xl font-semibold text-ink-900">Sua conta está restrita</h1>
        <p className="text-ink-600">
          A moderação restringiu a conta @{user.handle}{" "}
          {formatSanctionUntil(sanction.restrictedUntil)}. Até lá, não dá para usar o
          site.
        </p>
        {sanction.reason ? (
          <p className="rounded-xl bg-surface p-4 text-sm text-ink-700 ring-1 ring-ink-200">
            <strong className="font-semibold">Motivo:</strong> {sanction.reason}
          </p>
        ) : null}
        <p className="text-sm text-ink-500">
          Acha que foi um engano? Responda pelo contato que está nos{" "}
          <Link href="/termos" className="font-medium text-link-700 hover:underline">
            termos de uso
          </Link>
          , a partir do e-mail da sua conta.
        </p>
      </div>
      <form action={logoutAction}>
        <Button type="submit" variant="secondary">
          Sair
        </Button>
      </form>
    </main>
  );
}
