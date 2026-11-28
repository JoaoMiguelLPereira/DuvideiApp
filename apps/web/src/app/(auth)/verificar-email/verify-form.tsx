"use client";

import { useActionState } from "react";

import {
  resendCodeAction,
  verifyEmailAction,
  type VerifyFormState,
} from "@/app/actions/verify-email";
import { Alert } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/form";

export function VerifyForm({ sendError }: { sendError: string | null }) {
  const [state, verify, verifying] = useActionState<VerifyFormState, FormData>(
    verifyEmailAction,
    null,
  );
  const [resent, resend, resending] = useActionState<VerifyFormState>(
    resendCodeAction,
    null,
  );

  const error = state?.error ?? resent?.error ?? (resent ? null : sendError);

  return (
    <div className="space-y-4">
      {error ? <Alert tone="error">{error}</Alert> : null}
      {resent?.sent && !state?.error ? (
        <Alert tone="success">Enviamos um código novo.</Alert>
      ) : null}

      <form action={verify} className="space-y-4">
        <div>
          <Label htmlFor="code">Código de 6 números</Label>
          <Input
            id="code"
            name="code"
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="[0-9 ]*"
            maxLength={7}
            placeholder="000000"
            required
            autoFocus
            className="text-center font-mono text-2xl tracking-[0.4em]"
          />
        </div>
        <Button type="submit" className="w-full" disabled={verifying}>
          {verifying ? "Confirmando..." : "Confirmar e-mail"}
        </Button>
      </form>

      <form action={resend} className="text-center">
        <button
          type="submit"
          disabled={resending}
          className="text-sm font-medium text-link-700 hover:underline disabled:opacity-60"
        >
          {resending ? "Enviando..." : "Não chegou? Enviar outro código"}
        </button>
      </form>
    </div>
  );
}
