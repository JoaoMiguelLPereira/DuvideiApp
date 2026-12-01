"use client";

import { useActionState, useEffect, useState } from "react";

import { handleSchema } from "@respondeaki/core";

import {
  checkHandleAction,
  chooseHandleAction,
  type AuthFormState,
} from "@/app/actions/auth";
import { Alert } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FieldError, FieldHint, Input, Label } from "@/components/ui/form";

const initialState: AuthFormState = null;

type CheckStatus = "idle" | "checking" | "free" | "taken";

export function HandleForm({ suggestion }: { suggestion: string }) {
  const [state, formAction, pending] = useActionState(
    chooseHandleAction,
    initialState,
  );
  const [value, setValue] = useState(suggestion);
  const [status, setStatus] = useState<CheckStatus>("idle");

  const normalized = value.trim().toLowerCase();
  // mesma regra do servidor, para avisar enquanto a pessoa digita
  const parsed = handleSchema.safeParse(normalized);
  const formatError = parsed.success ? null : parsed.error.issues[0]?.message;
  const isValid = parsed.success;

  useEffect(() => {
    // o @ sugerido é o atual: já é válido por construção
    if (!isValid || normalized === suggestion) {
      setStatus("idle");
      return;
    }

    setStatus("checking");
    let alive = true;
    const timer = setTimeout(() => {
      void checkHandleAction(normalized).then((free) => {
        if (alive) setStatus(free ? "free" : "taken");
      });
    }, 400);

    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [isValid, normalized, suggestion]);

  return (
    <form action={formAction} className="space-y-4" noValidate>
      {state?.error ? <Alert tone="error">{state.error}</Alert> : null}

      <div>
        <Label htmlFor="handle">Seu @</Label>
        <div className="relative">
          <span
            aria-hidden
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-ink-400"
          >
            @
          </span>
          <Input
            id="handle"
            name="handle"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            className="pl-7"
            autoComplete="username"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            maxLength={30}
            required
          />
        </div>
        {formatError ? <FieldError>{formatError}</FieldError> : null}
        <FieldError>{state?.fieldErrors?.handle?.[0]}</FieldError>
        {status === "checking" ? (
          <FieldHint>Verificando se está livre...</FieldHint>
        ) : null}
        {status === "free" ? (
          <FieldHint>{`@${normalized} está livre.`}</FieldHint>
        ) : null}
        {status === "taken" ? (
          <FieldError>Esse @ já está em uso. Tente outro.</FieldError>
        ) : null}
        <FieldHint>
          {"De 3 a 30 caracteres: letras minúsculas, números, ponto, hífen ou underline."}
        </FieldHint>
      </div>

      <Button
        type="submit"
        className="w-full"
        disabled={pending || Boolean(formatError) || status === "taken"}
      >
        {pending ? "Salvando..." : "Escolher meu @ e continuar"}
      </Button>
    </form>
  );
}
