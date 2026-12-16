"use client";

import { useEffect, useState } from "react";

import { Alert } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  PUSH_DISABLED_KEY,
  removePushTokenFromServer,
} from "@/components/native-push-manager";
import { hapticLight, isNativeCapacitor } from "@/lib/haptics";

type PushState = "hidden" | "loading" | "enabled" | "disabled" | "denied";

/**
 * Cartão exibido apenas dentro do app Android/iOS para ativar ou desativar
 * notificações push neste aparelho.
 */
export function PushSettings() {
  const [state, setState] = useState<PushState>("hidden");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isNativeCapacitor()) return;
    setState("loading");

    let cancelled = false;
    void (async () => {
      try {
        const { PushNotifications } = await import(
          "@capacitor/push-notifications"
        );
        const perm = await PushNotifications.checkPermissions();
        if (cancelled) return;

        if (perm.receive === "denied") {
          setState("denied");
          return;
        }
        const disabledLocally =
          localStorage.getItem(PUSH_DISABLED_KEY) === "1";
        setState(
          perm.receive === "granted" && !disabledLocally
            ? "enabled"
            : "disabled",
        );
      } catch {
        if (!cancelled) setState("disabled");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  if (state === "hidden") return null;

  async function enable() {
    setBusy(true);
    setError(null);
    hapticLight();
    try {
      const { PushNotifications } = await import(
        "@capacitor/push-notifications"
      );
      let perm = await PushNotifications.checkPermissions();
      if (
        perm.receive === "prompt" ||
        perm.receive === "prompt-with-rationale"
      ) {
        perm = await PushNotifications.requestPermissions();
      }
      if (perm.receive !== "granted") {
        setState("denied");
        return;
      }
      localStorage.removeItem(PUSH_DISABLED_KEY);
      await PushNotifications.register();
      setState("enabled");
    } catch {
      setError("Não foi possível ativar as notificações neste aparelho.");
    } finally {
      setBusy(false);
    }
  }

  async function disable() {
    setBusy(true);
    setError(null);
    hapticLight();
    try {
      localStorage.setItem(PUSH_DISABLED_KEY, "1");
      await removePushTokenFromServer();
      const { PushNotifications } = await import(
        "@capacitor/push-notifications"
      );
      await PushNotifications.unregister().catch(() => undefined);
      setState("disabled");
    } catch {
      setError("Não foi possível desativar as notificações.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Notificações no celular</CardTitle>
        <CardDescription>
          Avisos de mensagens, desafios de duelo, curtidas, comentários e novos
          seguidores neste aparelho.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {error ? <Alert tone="error">{error}</Alert> : null}
        {state === "loading" ? (
          <p className="text-sm text-ink-500">Verificando permissões…</p>
        ) : state === "denied" ? (
          <p className="text-sm text-ink-600">
            As notificações estão bloqueadas para o Fokar. Ative-as nas
            configurações do sistema do seu celular para receber avisos.
          </p>
        ) : state === "enabled" ? (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-emerald-700 font-medium">
              Ativadas neste aparelho
            </p>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              disabled={busy}
              onClick={() => void disable()}
            >
              {busy ? "Desativando…" : "Desativar neste aparelho"}
            </Button>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-ink-600">Desativadas neste aparelho.</p>
            <Button
              type="button"
              size="sm"
              disabled={busy}
              onClick={() => void enable()}
            >
              {busy ? "Ativando…" : "Ativar notificações"}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
