"use client";

import Link from "next/link";
import { useActionState } from "react";

import {
  requestPasswordResetAction,
  type PasswordResetFormState,
} from "@/app/actions/password-reset";
import { Alert } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FieldError, Input, Label } from "@/components/ui/form";

const initialState: PasswordResetFormState = null;

export function ForgotForm() {
  const [state, formAction, pending] = useActionState(
    requestPasswordResetAction,
    initialState,
  );

  if (state?.ok) {
    return (
      <div className="space-y-4">
        <Alert tone="success">
          Se o e-mail existir, você receberá um link em instantes. Olhe também o
          spam.
        </Alert>
        <p className="text-center text-sm text-ink-500">
          <Link
            href="/entrar"
            className="font-medium text-link-700 hover:underline"
          >
            Voltar para entrar
          </Link>
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4" noValidate>
      {state?.error ? <Alert tone="error">{state.error}</Alert> : null}

      <div>
        <Label htmlFor="email">E-mail</Label>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="voce@faculdade.edu.br"
          required
        />
        <FieldError>{state?.fieldErrors?.email?.[0]}</FieldError>
      </div>

      <Button type="submit" className="w-full" disabled={pending}>
        {pending ? "Enviando..." : "Enviar link de redefinição"}
      </Button>

      <p className="text-center text-sm text-ink-500">
        Lembrou a senha?{" "}
        <Link
          href="/entrar"
          className="font-medium text-link-700 hover:underline"
        >
          Entrar
        </Link>
      </p>
    </form>
  );
}
