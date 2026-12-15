"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState } from "react";

import { handleSchema } from "@respondeaki/core";

import {
  changeHandleAction,
  checkHandleAction,
  type ChangeHandleState,
} from "@/app/actions/auth";
import { Alert } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FieldError, FieldHint, Input, Label } from "@/components/ui/form";

type CheckStatus = "idle" | "checking" | "free" | "taken";

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "America/Sao_Paulo",
  });
}

/**
 * Troca do @ depois do cadastro. Grátis: a cada 3 meses; premium: a cada
 * 7 dias. Enquanto o prazo não passa, o campo fica travado com a data.
 */
export function HandleChangeForm({
  current,
  premium,
  availableAt,
}: {
  current: string;
  premium: boolean;
  /** ISO da próxima troca liberada; null = já pode trocar */
  availableAt: string | null;
}) {
  const router = useRouter();
  const [state, formAction, pending] = useActionState<ChangeHandleState, FormData>(
    changeHandleAction,
    null,
  );
  const [value, setValue] = useState(current);
  const [status, setStatus] = useState<CheckStatus>("idle");

  const lockedUntil = availableAt ? formatDate(availableAt) : null;
  const locked = lockedUntil !== null;
  const normalized = value.trim().toLowerCase();
  const unchanged = normalized === current;
  const parsed = handleSchema.safeParse(normalized);
  const formatError = parsed.success ? null : parsed.error.issues[0]?.message;

  useEffect(() => {
    if (state?.saved) router.refresh();
  }, [state, router]);

  useEffect(() => {
    if (locked || !parsed.success || unchanged) {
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
  }, [locked, parsed.success, unchanged, normalized]);

  const rule = premium
    ? "Com o premium, você pode trocar o @ uma vez por semana."
    : "No plano grátis, você pode trocar o @ a cada 3 meses.";

  return (
    <form action={formAction} className="space-y-4" noValidate>
      {state?.error ? <Alert tone="error">{state.error}</Alert> : null}
      {state?.saved ? (
        <Alert tone="success">{`Pronto! Agora você é @${state.saved}.`}</Alert>
      ) : null}

      <div>
        <Label htmlFor="new-handle">Seu @</Label>
        <div className="relative">
          <span
            aria-hidden
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-ink-400"
          >
            @
          </span>
          <Input
            id="new-handle"
            name="handle"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            className="pl-7"
            autoComplete="username"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            maxLength={30}
            disabled={locked}
            required
          />
        </div>
        {!locked && !unchanged && formatError ? <FieldError>{formatError}</FieldError> : null}
        <FieldError>{state?.fieldErrors?.handle?.[0]}</FieldError>
        {status === "checking" ? <FieldHint>Verificando se está livre...</FieldHint> : null}
        {status === "free" ? <FieldHint>{`@${normalized} está livre.`}</FieldHint> : null}
        {status === "taken" ? (
          <FieldError>Esse @ já está em uso. Tente outro.</FieldError>
        ) : null}
        <FieldHint>
          {locked
            ? `Você trocou o @ há pouco. Próxima troca liberada em ${lockedUntil}.`
            : `${rule} O link antigo do seu perfil para de funcionar.`}
        </FieldHint>
        {locked && !premium ? (
          <p className="mt-1.5 text-xs">
            <Link href="/premium" className="font-medium text-link-700 hover:underline">
              Com o premium, dá para trocar toda semana →
            </Link>
          </p>
        ) : null}
      </div>

      <Button
        type="submit"
        disabled={
          locked || pending || unchanged || Boolean(formatError) || status === "taken"
        }
      >
        {pending ? "Salvando..." : "Trocar @"}
      </Button>
    </form>
  );
}
