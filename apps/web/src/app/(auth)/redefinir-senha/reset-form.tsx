"use client";

import Link from "next/link";
import { useActionState } from "react";

import {
  resetPasswordAction,
  type PasswordResetFormState,
} from "@/app/actions/password-reset";
import { Alert } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  FieldError,
  FieldHint,
  Input,
  Label,
} from "@/components/ui/form";

const initialState: PasswordResetFormState = null;

export function ResetForm({ token }: { token: string }) {
  const [state, formAction, pending] = useActionState(
    resetPasswordAction,
    initialState,
  );

  if (state?.ok) {
    return (
      <div className="space-y-4">
        <Alert tone="success">
          Senha redefinida! Já dá para entrar com a nova senha.
        </Alert>
        <p className="text-center text-sm text-ink-500">
          <Link
            href="/entrar"
            className="font-medium text-link-700 hover:underline"
          >
            Ir para o login
          </Link>
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4" noValidate>
      {state?.error ? <Alert tone="error">{state.error}</Alert> : null}

      <input type="hidden" name="token" value={token} />

      <div>
        <Label htmlFor="password">Nova senha</Label>
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          placeholder="Mínimo de 8 caracteres"
          required
        />
        <FieldHint>Use ao menos 8 caracteres, com letras e números.</FieldHint>
        <FieldError>{state?.fieldErrors?.password?.[0]}</FieldError>
      </div>

      <div>
        <Label htmlFor="confirmPassword">Confirme a nova senha</Label>
        <Input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          placeholder="Repita a senha"
          required
        />
        <FieldError>{state?.fieldErrors?.confirmPassword?.[0]}</FieldError>
      </div>

      <Button type="submit" className="w-full" disabled={pending}>
        {pending ? "Salvando..." : "Salvar nova senha"}
      </Button>
    </form>
  );
}
