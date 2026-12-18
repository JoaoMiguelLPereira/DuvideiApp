"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { hapticLight, isNativeCapacitor } from "@/lib/haptics";

export const PUSH_TOKEN_KEY = "fokar:push-token";
export const PUSH_DISABLED_KEY = "fokar:push-disabled";

function isPushDisabledLocally(): boolean {
  try {
    return localStorage.getItem(PUSH_DISABLED_KEY) === "1";
  } catch {
    return false;
  }
}

export async function syncPushTokenWithServer(
  token: string,
  platform: "ANDROID" | "IOS",
): Promise<void> {
  try {
    localStorage.setItem(PUSH_TOKEN_KEY, token);
  } catch {
    // ignora
  }
  await fetch("/api/push/devices", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ token, platform }),
  });
}

export async function removePushTokenFromServer(): Promise<void> {
  let token: string | null = null;
  try {
    token = localStorage.getItem(PUSH_TOKEN_KEY);
    localStorage.removeItem(PUSH_TOKEN_KEY);
  } catch {
    // ignora
  }
  if (!token) return;
  await fetch("/api/push/devices", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ token }),
  }).catch(() => undefined);
}

/**
 * Registra o aparelho para receber notificações push (FCM/APNs) quando o
 * usuário está autenticado dentro do app Capacitor, e navega para a página
 * correspondente ao tocar numa notificação.
 */
export function NativePushManager({ userId }: { userId: string }) {
  const router = useRouter();

  useEffect(() => {
    if (!isNativeCapacitor()) return;

    let cancelled = false;
    const cleanups: Array<() => Promise<void>> = [];

    void (async () => {
      try {
        const [{ Capacitor }, { PushNotifications }] = await Promise.all([
          import("@capacitor/core"),
          import("@capacitor/push-notifications"),
        ]);

        if (cancelled) return;

        const platform = Capacitor.getPlatform() === "ios" ? "IOS" : "ANDROID";

        const regHandle = await PushNotifications.addListener(
          "registration",
          (token) => {
            if (isPushDisabledLocally()) return;
            void syncPushTokenWithServer(token.value, platform).catch(
              () => undefined,
            );
          },
        );
        cleanups.push(() => regHandle.remove());

        const actionHandle = await PushNotifications.addListener(
          "pushNotificationActionPerformed",
          (action) => {
            const rawHref = (
              action.notification.data as { href?: unknown } | undefined
            )?.href;
            if (
              typeof rawHref === "string" &&
              rawHref.startsWith("/") &&
              !rawHref.startsWith("//")
            ) {
              hapticLight();
              router.push(rawHref);
            }
          },
        );
        cleanups.push(() => actionHandle.remove());

        if (isPushDisabledLocally()) return;

        let perm = await PushNotifications.checkPermissions();
        if (
          perm.receive === "prompt" ||
          perm.receive === "prompt-with-rationale"
        ) {
          perm = await PushNotifications.requestPermissions();
        }

        if (!cancelled && perm.receive === "granted") {
          await PushNotifications.register();
        }
      } catch {
        // segue normalmente se push não estiver configurado no aparelho/build
      }
    })();

    return () => {
      cancelled = true;
      for (const cleanup of cleanups) {
        void cleanup().catch(() => undefined);
      }
    };
  }, [router, userId]);

  return null;
}
