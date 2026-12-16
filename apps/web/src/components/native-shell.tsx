"use client";

import { useEffect } from "react";

type CapacitorGlobal = {
  isNativePlatform?: () => boolean;
};

/**
 * Integra o site com os plugins nativos do Capacitor quando aberto dentro
 * do app Android ou iOS (status bar, splash screen e botão Voltar do Android).
 * No navegador comum não faz nada.
 */
export function NativeShell() {
  useEffect(() => {
    const cap = (window as Window & { Capacitor?: CapacitorGlobal }).Capacitor;
    if (!cap?.isNativePlatform?.()) return;

    let observer: MutationObserver | undefined;
    let backHandle: { remove: () => Promise<void> } | undefined;
    let cancelled = false;

    void (async () => {
      try {
        const [{ Capacitor }, { App }, { SplashScreen }, { StatusBar, Style }] =
          await Promise.all([
            import("@capacitor/core"),
            import("@capacitor/app"),
            import("@capacitor/splash-screen"),
            import("@capacitor/status-bar"),
          ]);

        if (cancelled) return;

        const platform = Capacitor.getPlatform();
        document.documentElement.dataset.nativePlatform = platform;

        await SplashScreen.hide().catch(() => undefined);

        const syncStatusBar = async () => {
          const isDark = document.documentElement.dataset.mode === "dark";
          try {
            await StatusBar.setStyle({
              style: isDark ? Style.Dark : Style.Light,
            });
            if (platform === "android") {
              await StatusBar.setBackgroundColor({
                color: isDark ? "#111216" : "#f7f5f2",
              });
            }
          } catch {
            // dispositivo ou webview sem suporte a alteração da status bar
          }
        };

        await syncStatusBar();

        observer = new MutationObserver(() => {
          void syncStatusBar();
        });
        observer.observe(document.documentElement, {
          attributes: true,
          attributeFilter: ["data-mode"],
        });

        if (platform === "android") {
          backHandle = await App.addListener("backButton", ({ canGoBack }) => {
            if (canGoBack && window.history.length > 1) {
              window.history.back();
            } else {
              void App.minimizeApp().catch(() => undefined);
            }
          });
        }
      } catch {
        // segue normalmente se algum plugin nativo não estiver disponível
      }
    })();

    return () => {
      cancelled = true;
      observer?.disconnect();
      void backHandle?.remove().catch(() => undefined);
    };
  }, []);

  return null;
}
