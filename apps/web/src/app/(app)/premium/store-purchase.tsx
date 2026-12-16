"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { PurchasesPackage } from "@revenuecat/purchases-capacitor";

import { Alert } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type StoreKind = "APP_STORE" | "PLAY_STORE";

type Props = {
  userId: string;
  apiKeys: { ios: string | null; android: string | null };
  premiumActive: boolean;
  premiumUntilLabel: string | null;
  storeSubscription: {
    store: StoreKind;
    willRenew: boolean;
    expiresLabel: string | null;
  } | null;
};

type CapacitorGlobal = {
  isNativePlatform?: () => boolean;
};

let configuredPromise: Promise<void> | null = null;

function storeName(store: StoreKind | "ios" | "android"): string {
  return store === "APP_STORE" || store === "ios" ? "App Store" : "Google Play";
}

function packageLabels(
  pkg: PurchasesPackage,
  packageTypeEnum: Record<string, string>,
): { title: string; suffix: string } {
  switch (pkg.packageType) {
    case packageTypeEnum.MONTHLY:
      return { title: "Mensal", suffix: "/mês" };
    case packageTypeEnum.SIX_MONTH:
      return { title: "Semestral", suffix: "/6 meses" };
    case packageTypeEnum.ANNUAL:
      return { title: "Anual", suffix: "/ano" };
    case packageTypeEnum.THREE_MONTH:
      return { title: "Trimestral", suffix: "/3 meses" };
    case packageTypeEnum.WEEKLY:
      return { title: "Semanal", suffix: "/semana" };
    default:
      return { title: pkg.product.title, suffix: "" };
  }
}

function isUserCancelled(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  const err = error as { code?: string | number; userCancelled?: boolean };
  return (
    err.userCancelled === true ||
    err.code === "1" ||
    err.code === 1 ||
    err.code === "PURCHASE_CANCELLED_ERROR"
  );
}

async function syncWithServer(): Promise<void> {
  const response = await fetch("/api/premium/store/sync", { method: "POST" });
  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as {
      error?: string;
    } | null;
    throw new Error(
      body?.error ?? "Não foi possível confirmar a assinatura no servidor.",
    );
  }
}

export function StorePurchase({
  userId,
  apiKeys,
  premiumActive,
  premiumUntilLabel,
  storeSubscription,
}: Props) {
  const router = useRouter();
  const [platform, setPlatform] = useState<"ios" | "android">("android");
  const [packages, setPackages] = useState<PurchasesPackage[]>([]);
  const [packageTypes, setPackageTypes] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<
    "loading" | "ready" | "unavailable" | "error"
  >("loading");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    const cap = (window as Window & { Capacitor?: CapacitorGlobal }).Capacitor;
    if (!cap?.isNativePlatform?.()) {
      setStatus("unavailable");
      return;
    }

    let cancelled = false;

    void (async () => {
      try {
        const [{ Capacitor }, rc] = await Promise.all([
          import("@capacitor/core"),
          import("@revenuecat/purchases-capacitor"),
        ]);

        if (cancelled) return;

        const currentPlatform =
          Capacitor.getPlatform() === "ios" ? "ios" : "android";
        setPlatform(currentPlatform);
        setPackageTypes(rc.PACKAGE_TYPE as unknown as Record<string, string>);

        const apiKey =
          currentPlatform === "ios" ? apiKeys.ios : apiKeys.android;
        if (!apiKey) {
          setStatus("unavailable");
          return;
        }

        if (!configuredPromise) {
          configuredPromise = (async () => {
            const { isConfigured } = await rc.Purchases.isConfigured();
            if (!isConfigured) {
              await rc.Purchases.configure({ apiKey, appUserID: userId });
            }
          })();
        }
        await configuredPromise;

        const { appUserID } = await rc.Purchases.getAppUserID();
        if (appUserID !== userId) {
          await rc.Purchases.logIn({ appUserID: userId });
        }

        if (!storeSubscription && !premiumActive) {
          const offerings = await rc.Purchases.getOfferings();
          if (cancelled) return;
          setPackages(offerings.current?.availablePackages ?? []);
        }

        if (!cancelled) setStatus("ready");
      } catch {
        if (!cancelled) {
          setStatus("error");
          setError("Não foi possível carregar os planos da loja.");
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [apiKeys.android, apiKeys.ios, premiumActive, storeSubscription, userId]);

  async function handlePurchase(aPackage: PurchasesPackage) {
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      const { Purchases } = await import("@revenuecat/purchases-capacitor");
      await Purchases.purchasePackage({ aPackage });
      await syncWithServer();
      router.refresh();
    } catch (err) {
      if (!isUserCancelled(err)) {
        setError(
          err instanceof Error
            ? err.message
            : "Não foi possível concluir a compra.",
        );
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleRestore() {
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      const { Purchases } = await import("@revenuecat/purchases-capacitor");
      await Purchases.restorePurchases();
      await syncWithServer();
      setNotice("Compras verificadas com a loja.");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Não foi possível restaurar as compras.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function handleManage() {
    setBusy(true);
    setError(null);
    try {
      const { Purchases } = await import("@revenuecat/purchases-capacitor");
      const { customerInfo } = await Purchases.getCustomerInfo();
      if (customerInfo.managementURL) {
        window.location.href = customerInfo.managementURL;
        return;
      }
      setNotice(
        `Gerencie sua assinatura nas configurações da sua conta na ${storeName(storeSubscription?.store ?? platform)}.`,
      );
    } catch {
      setError("Não foi possível abrir o gerenciamento da assinatura.");
    } finally {
      setBusy(false);
    }
  }

  const labelStore = storeName(storeSubscription?.store ?? platform);

  if (status === "unavailable") {
    return (
      <p className="text-center text-sm text-ink-500">
        As assinaturas pelo app ainda não estão disponíveis.
      </p>
    );
  }

  if (storeSubscription) {
    return (
      <div className="space-y-4">
        <div className="rounded-2xl border border-ink-200 bg-ink-50/60 p-4 text-sm text-ink-800">
          <p className="font-semibold text-ink-900">
            Sua assinatura pela {labelStore} está ativa
          </p>
          {storeSubscription.expiresLabel ? (
            <p className="mt-1 text-ink-600">
              {storeSubscription.willRenew
                ? `Renova em ${storeSubscription.expiresLabel}.`
                : `Termina em ${storeSubscription.expiresLabel}.`}
            </p>
          ) : null}
        </div>
        {error ? <Alert tone="error">{error}</Alert> : null}
        {notice ? <Alert tone="success">{notice}</Alert> : null}
        <div className="flex flex-wrap gap-3">
          <Button type="button" onClick={handleManage} disabled={busy}>
            {busy ? "Abrindo…" : "Gerenciar assinatura"}
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={handleRestore}
            disabled={busy}
          >
            Restaurar compras
          </Button>
        </div>
      </div>
    );
  }

  if (premiumActive) {
    return (
      <div className="space-y-4">
        <p className="text-sm text-ink-700">
          {premiumUntilLabel
            ? `Seu premium já está ativo até ${premiumUntilLabel}.`
            : "Seu premium já está ativo."}
        </p>
        {error ? <Alert tone="error">{error}</Alert> : null}
        {notice ? <Alert tone="success">{notice}</Alert> : null}
        <Button
          type="button"
          variant="secondary"
          onClick={handleRestore}
          disabled={busy}
        >
          {busy ? "Verificando…" : "Restaurar compras"}
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {status === "loading" ? (
        <p className="text-sm text-ink-500">Carregando planos da {labelStore}…</p>
      ) : packages.length === 0 && !error ? (
        <p className="text-sm text-ink-500">
          Nenhum plano disponível na {labelStore} no momento.
        </p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-3">
          {packages.map((pkg) => {
            const { title, suffix } = packageLabels(pkg, packageTypes);
            const isAnnual = pkg.packageType === packageTypes.ANNUAL;
            return (
              <div
                key={pkg.identifier}
                className={cn(
                  "flex flex-col justify-between rounded-2xl border p-4",
                  isAnnual
                    ? "border-amber-500 bg-amber-50/50 ring-1 ring-amber-400"
                    : "border-ink-200",
                )}
              >
                <div>
                  <p className="text-sm font-semibold text-ink-900">{title}</p>
                  <p className="mt-2 text-2xl font-bold text-ink-900">
                    {pkg.product.priceString}
                    {suffix ? (
                      <span className="text-xs font-normal text-ink-500">
                        {" "}
                        {suffix}
                      </span>
                    ) : null}
                  </p>
                </div>
                <Button
                  type="button"
                  className="mt-4 w-full"
                  disabled={busy}
                  onClick={() => handlePurchase(pkg)}
                >
                  {busy ? "Processando…" : "Assinar"}
                </Button>
              </div>
            );
          })}
        </div>
      )}

      {error ? <Alert tone="error">{error}</Alert> : null}
      {notice ? <Alert tone="success">{notice}</Alert> : null}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={handleRestore}
          disabled={busy}
        >
          {busy ? "Verificando…" : "Restaurar compras"}
        </Button>
      </div>

      <p className="text-xs leading-relaxed text-ink-400">
        A assinatura renova automaticamente pelo mesmo valor e período, a menos
        que seja cancelada pelo menos 24 horas antes do fim do período atual,
        nas configurações da sua conta da {labelStore}. O pagamento é cobrado na
        sua conta da loja na confirmação da compra.{" "}
        <Link href="/termos" className="underline hover:text-ink-600">
          Termos de Uso
        </Link>{" "}
        e{" "}
        <Link href="/privacidade" className="underline hover:text-ink-600">
          Política de Privacidade
        </Link>
        .
      </p>
    </div>
  );
}
