import Link from "next/link";
import type { ReactNode } from "react";

import { SiteHeader } from "@/components/site-header";
import { APP_NAME, CONTACT_EMAIL, LEGAL_UPDATED_AT } from "@/lib/brand";

/** Moldura comum dos Termos de Uso e da Política de Privacidade. */
export function LegalPage({
  title,
  current,
  intro,
  children,
}: {
  title: string;
  current: "termos" | "privacidade";
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6 sm:py-14">
        <div className="mb-8">
          <Link href="/" className="text-sm font-medium text-link-700 hover:underline">
            ← Voltar ao início
          </Link>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">
            {title}
          </h1>
          <p className="mt-1 text-sm text-ink-500">
            Última atualização: {LEGAL_UPDATED_AT} · {APP_NAME}
          </p>
          {intro ? <div className="mt-4 text-sm leading-relaxed text-ink-600">{intro}</div> : null}
        </div>

        <article className="space-y-8 rounded-2xl bg-surface p-6 text-sm leading-relaxed text-ink-700 shadow-sm ring-1 ring-ink-200/70 sm:p-8">
          {children}
        </article>
      </main>

      <footer className="border-t border-ink-100 bg-surface">
        <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-sm text-ink-400 sm:px-6">
          <p>
            © {new Date().getFullYear()} {APP_NAME}
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/privacidade"
              className={
                current === "privacidade"
                  ? "font-medium text-ink-600 hover:underline"
                  : "hover:text-ink-700 hover:underline"
              }
            >
              Privacidade
            </Link>
            <Link
              href="/termos"
              className={
                current === "termos"
                  ? "font-medium text-ink-600 hover:underline"
                  : "hover:text-ink-700 hover:underline"
              }
            >
              Termos de Uso
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

/** Seção numerada; o `id` vira âncora (ex.: /termos#premium). */
export function LegalSection({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 space-y-3">
      <h2 className="text-base font-semibold text-ink-900">{title}</h2>
      {children}
    </section>
  );
}

export function LegalList({ children }: { children: ReactNode }) {
  return <ul className="list-disc space-y-1.5 pl-5 text-ink-600">{children}</ul>;
}

/** E-mail de contato; sem "@" (ainda não preenchido) aparece como texto. */
export function ContactEmail() {
  if (!CONTACT_EMAIL.includes("@")) {
    return <strong className="font-semibold text-ink-900">{CONTACT_EMAIL}</strong>;
  }
  return (
    <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-link-700 hover:underline">
      {CONTACT_EMAIL}
    </a>
  );
}

export function InlineLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="font-medium text-link-700 hover:underline">
      {children}
    </Link>
  );
}
