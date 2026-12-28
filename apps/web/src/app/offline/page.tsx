import type { Metadata } from "next";

import { APP_NAME } from "@/lib/brand";

import { RetryButton } from "./retry-button";
import { Foca } from "@/components/foca";

export const metadata: Metadata = {
  title: "Sem conexão",
  robots: { index: false, follow: false },
};

export const dynamic = "force-static";

/** Mostrada pelo service worker quando uma página não carrega por falta de internet. */
export default function OfflinePage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center">
      <Foca mood="dormindo" size={140} />
      <h1 className="text-2xl font-semibold">Você está sem internet</h1>
      <p className="max-w-sm text-ink-500">
        O {APP_NAME} precisa de conexão para carregar esta página. Assim que a
        internet voltar, tente de novo.
      </p>
      <RetryButton />
    </main>
  );
}
