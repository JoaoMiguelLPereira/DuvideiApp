import type { ReactNode } from "react";

import { SiteHeader } from "@/components/site-header";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">{children}</div>
      </main>
      <footer className="border-t border-ink-100 bg-white py-6 text-center text-sm text-ink-400">
        RespondeAki · feito por estudantes, para estudantes
      </footer>
    </div>
  );
}
