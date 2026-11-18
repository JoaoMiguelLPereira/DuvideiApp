"use client";

import Link from "next/link";
import { useActionState } from "react";

import { registerAction, type AuthFormState } from "@/app/actions/auth";
import { Alert } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  FieldError,
  FieldHint,
  Input,
  Label,
} from "@/components/ui/form";

const initialState: AuthFormState = null;

export function RegisterForm({ redirectTo }: { redirectTo?: string }) {
  const [state, formAction, pending] = useActionState(
    registerAction,
    initialState,
  );

  return (
    <form action={formAction} className="space-y-4" noValidate>
      {state?.error ? <Alert tone="error">{state.error}</Alert> : null}

      {redirectTo ? (
        <input type="hidden" name="redirectTo" value={redirectTo} />
      ) : null}

      <div>
        <Label htmlFor="name">Nome</Label>
        <Input
          id="name"
          name="name"
          autoComplete="name"
          placeholder="Como podemos te chamar?"
          required
        />
        <FieldError>{state?.fieldErrors?.name?.[0]}</FieldError>
      </div>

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

      <div>
        <Label htmlFor="password">Senha</Label>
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
        <Label htmlFor="confirmPassword">Confirme a senha</Label>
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
        {pending ? "Criando conta..." : "Criar conta"}
      </Button>

      <p className="text-xs leading-relaxed text-ink-400">
        Ao criar a conta você concorda em compartilhar apenas material que tem
        direito de divulgar. Conteúdo protegido por direitos autorais pode ser
        removido após denúncia.
      </p>

      <p className="text-center text-sm text-ink-500">
        Já tem conta?{" "}
        <Link
          href="/entrar"
          className="font-medium text-brand-700 hover:underline"
        >
          Entrar
        </Link>
      </p>
    </form>
  );
}
