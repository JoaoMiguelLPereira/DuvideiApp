import Link from "next/link";
import type { ReactNode } from "react";

import { SiteHeader } from "@/components/site-header";
import { APP_NAME } from "@/lib/brand";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-ink-50">
      <SiteHeader />
      <main className="fokar-aura-bg flex flex-1 items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">{children}</div>
      </main>
      <footer className="border-t border-ink-100 bg-surface px-4 py-6 text-center text-sm text-ink-400">
        <p>{APP_NAME} · feito por estudantes, para estudantes</p>
        <nav aria-label="Links legais" className="mt-2 flex justify-center gap-4 text-xs">
          <Link href="/privacidade" className="hover:text-ink-700 hover:underline">
            Privacidade
          </Link>
          <Link href="/termos" className="hover:text-ink-700 hover:underline">
            Termos de Uso
          </Link>
        </nav>
      </footer>
    </div>
  );
}
