"use client";

import { useState, type FormEvent } from "react";

import { logoutAction } from "@/app/actions/auth";
import { clearOfflinePages } from "@/lib/offline-pages";
import { Alert } from "@/components/ui/badge";
import { Button, buttonClass } from "@/components/ui/button";
import { FieldHint, Input, Label } from "@/components/ui/form";

type Info = {
  hasPassword: boolean;
  premiumUntil: string | null;
  activeSubscription: boolean;
  activeStoreSubscription: "APP_STORE" | "PLAY_STORE" | null;
  documents: number;
};

/** Baixar os dados da conta e excluir a conta (LGPD). */
export function AccountData({ handle, info }: { handle: string; info: Info }) {
  const [open, setOpen] = useState(false);
  const [secret, setSecret] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const premiumDate = info.premiumUntil
    ? new Date(info.premiumUntil).toLocaleDateString("pt-BR")
    : null;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);

    try {
      const response = await fetch("/api/me/account", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(info.hasPassword ? { password: secret } : { handle: secret }),
      });
      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error ?? "Não foi possível excluir a conta.");
      }
      // a conta já não existe: limpa o cookie e volta para a home
      await clearOfflinePages();
      await logoutAction();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Erro inesperado.");
      setPending(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-ink-900">Baixar meus dados</p>
          <p className="text-sm text-ink-500">
            Um arquivo JSON com perfil, sessões, materiais, publicações, mensagens e
            pagamentos.
          </p>
        </div>
        <a href="/api/me/export" download className={buttonClass("secondary", "sm")}>
          Baixar (.json)
        </a>
      </div>

      <div className="border-t border-ink-100 pt-6">
        <p className="text-sm font-medium text-ink-900">Excluir minha conta</p>
        <p className="mt-1 text-sm text-ink-500">
          Apaga para sempre seu perfil, sessões de estudo, publicações, mensagens e os
          materiais que você enviou, com os arquivos. Não dá para desfazer.
        </p>

        {!open ? (
          <Button variant="danger" size="sm" className="mt-3" onClick={() => setOpen(true)}>
            Excluir minha conta
          </Button>
        ) : (
          <form onSubmit={submit} className="mt-4 space-y-4">
            <Alert tone="error">
              <ul className="list-disc space-y-1 pl-4">
                {info.documents > 0 ? (
                  <li>
                    {info.documents === 1
                      ? "O material que você enviou sai da biblioteca."
                      : `Os ${info.documents} materiais que você enviou saem da biblioteca.`}
                  </li>
                ) : null}
                {info.activeSubscription ? (
                  <li>Sua assinatura do premium é cancelada e não há novas cobranças.</li>
                ) : null}
                {info.activeStoreSubscription ? (
                  <li>
                    Excluir a conta <strong>não cancela</strong> automaticamente a
                    assinatura na{" "}
                    {info.activeStoreSubscription === "APP_STORE"
                      ? "App Store"
                      : "Google Play"}
                    . Cancele a renovação nas configurações da loja para evitar novas
                    cobranças.
                  </li>
                ) : null}
                {premiumDate ? (
                  <li>Você perde o premium que iria até {premiumDate}, sem reembolso.</li>
                ) : null}
                <li>
                  Grupos que você criou passam para o membro mais antigo (os que só
                  têm você são apagados).
                </li>
                <li>Seu @{handle} fica livre para outra pessoa usar.</li>
              </ul>
            </Alert>

            {error ? <Alert tone="error">{error}</Alert> : null}

            <div>
              <Label htmlFor="delete-confirm">
                {info.hasPassword ? "Sua senha" : `Digite @${handle} para confirmar`}
              </Label>
              <Input
                id="delete-confirm"
                type={info.hasPassword ? "password" : "text"}
                autoComplete={info.hasPassword ? "current-password" : "off"}
                spellCheck={false}
                value={secret}
                onChange={(event) => setSecret(event.target.value)}
                placeholder={info.hasPassword ? "" : `@${handle}`}
                required
              />
              <FieldHint>
                Antes, se quiser, baixe seus dados: depois da exclusão não dá para
                recuperá-los.
              </FieldHint>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button type="submit" variant="danger" disabled={pending || !secret.trim()}>
                {pending ? "Excluindo..." : "Excluir para sempre"}
              </Button>
              <Button
                type="button"
                variant="ghost"
                disabled={pending}
                onClick={() => {
                  setOpen(false);
                  setSecret("");
                  setError(null);
                }}
              >
                Cancelar
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
