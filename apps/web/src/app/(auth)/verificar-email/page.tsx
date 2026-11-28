import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { logoutAction } from "@/app/actions/auth";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MailNotConfiguredError } from "@/lib/mailer";
import { HOME_PATH } from "@/lib/routes";
import { getCurrentUser } from "@/lib/session";
import {
  getCodeStatus,
  isEmailVerified,
  RESEND_COOLDOWN_MS,
  sendVerificationCode,
  VerificationError,
} from "@/server/email-verification";

import { VerifyForm } from "./verify-form";

export const metadata: Metadata = { title: "Confirme seu e-mail" };

/** "lucas.silva@ufpe.br" vira "lu•••••••@ufpe.br". */
function maskEmail(email: string): string {
  const [local, domain] = email.split("@");
  return `${local.slice(0, 2)}${"•".repeat(Math.max(3, local.length - 2))}@${domain}`;
}

export default async function VerificarEmailPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");
  if (await isEmailVerified(user.id)) redirect(HOME_PATH);

  // primeira vez aqui, ou o código anterior venceu: manda um sozinho
  let sendError: string | null = null;
  const status = await getCodeStatus(user.id);
  const canSend =
    !status ||
    (!status.valid && Date.now() - status.sentAt.getTime() >= RESEND_COOLDOWN_MS);
  if (canSend) {
    try {
      await sendVerificationCode(user.id);
    } catch (error) {
      sendError =
        error instanceof VerificationError
          ? error.message
          : error instanceof MailNotConfiguredError
            ? "O envio de e-mail ainda não está configurado no site. Avise quem cuida do Fokar."
            : "Não conseguimos enviar o código agora. Tente pedir outro.";
      if (!(error instanceof VerificationError || error instanceof MailNotConfiguredError)) {
        console.error("[verificar-email]", error);
      }
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">Confirme seu e-mail</CardTitle>
        <CardDescription>
          Enviamos um código para <strong>{maskEmail(user.email)}</strong>. Ele
          vale por 15 minutos. Olhe também o spam.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <VerifyForm sendError={sendError} />

        <form
          action={logoutAction}
          className="border-t border-ink-100 pt-4 text-center text-sm text-ink-500"
        >
          E-mail errado?{" "}
          <button
            type="submit"
            className="font-medium text-link-700 hover:underline"
          >
            Sair e criar a conta de novo
          </button>
        </form>
      </CardContent>
    </Card>
  );
}
