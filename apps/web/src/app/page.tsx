import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { SiteHeader } from "@/components/site-header";
import { buttonClass } from "@/components/ui/button";
import { APP_NAME } from "@/lib/brand";
import { HOME_PATH } from "@/lib/routes";
import { getCurrentUser } from "@/lib/session";

export const metadata: Metadata = {
  title: `${APP_NAME} — estude com quem já passou por isso`,
};

const pillars = [
  {
    title: "Biblioteca de PDFs",
    description:
      "Provas, resumos, listas e gabaritos organizados por faculdade, curso e matéria. Envie o seu e acesse o de quem já cursou.",
    icon: "📚",
    accent: "bg-brand-50 text-link-700",
  },
  {
    title: "Cronômetro de estudo",
    description:
      "Registre cada sessão, acompanhe horas, sequência de dias e evolua por matéria. Tudo salvo no seu perfil.",
    icon: "⏱️",
    accent: "bg-emerald-50 text-emerald-700",
  },
  {
    title: "Dúvidas da turma",
    description:
      "Poste a dúvida que travou seu estudo e receba respostas de quem já resolveu. Vote nas melhores e marque a solução.",
    icon: "💬",
    accent: "bg-amber-50 text-amber-700",
  },
];

export default async function HomePage() {
  // a apresentação é só para quem ainda não entrou
  if (await getCurrentUser()) redirect(HOME_PATH);

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />

      <main className="flex-1">
        <section className="mx-auto w-full max-w-6xl px-4 pt-16 pb-12 sm:px-6 sm:pt-24">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-link-700 ring-1 ring-inset ring-brand-100">
              Feito para a vida universitária
            </span>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl">
              Estude com o material de quem{" "}
              <span className="text-link-600">já passou por isso</span>.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-500">
              O {APP_NAME} junta a biblioteca de provas e resumos da sua
              faculdade, um cronômetro que registra suas horas de estudo e um
              espaço para tirar dúvidas com a turma — tudo em um só lugar.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/cadastrar"
                className={buttonClass("primary", "lg")}
              >
                Começar gratuitamente
              </Link>
              <Link
                href="/entrar"
                className={buttonClass("secondary", "lg")}
              >
                Já tenho conta
              </Link>
            </div>

            <p className="mt-4 text-sm text-ink-400">
              Grátis para estudantes. Você mantém os créditos do material que
              envia.
            </p>
          </div>

          <div className="mt-16 grid gap-5 sm:grid-cols-3">
            {pillars.map((pillar) => (
              <article
                key={pillar.title}
                className="rounded-2xl bg-surface p-6 shadow-sm ring-1 ring-ink-200/70"
              >
                <span
                  className={`grid size-11 place-items-center rounded-xl text-xl ${pillar.accent}`}
                  aria-hidden
                >
                  {pillar.icon}
                </span>
                <h2 className="mt-4 text-base font-semibold text-ink-900">
                  {pillar.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-ink-100 bg-surface">
          <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-14 sm:grid-cols-3 sm:px-6">
            <div>
              <p className="text-3xl font-semibold text-link-600">1</p>
              <h3 className="mt-2 font-medium text-ink-900">Crie sua conta</h3>
              <p className="mt-1 text-sm text-ink-500">
                Diga em qual faculdade e curso você estuda para receber o
                material certo.
              </p>
            </div>
            <div>
              <p className="text-3xl font-semibold text-link-600">2</p>
              <h3 className="mt-2 font-medium text-ink-900">
                Envie o que você tem
              </h3>
              <p className="mt-1 text-sm text-ink-500">
                Provas antigas, resumos e listas com gabarito — em PDF, com
                matéria e tipo.
              </p>
            </div>
            <div>
              <p className="text-3xl font-semibold text-link-600">3</p>
              <h3 className="mt-2 font-medium text-ink-900">
                Estude e acompanhe
              </h3>
              <p className="mt-1 text-sm text-ink-500">
                Use o cronômetro, acumule horas e compartilhe seu progresso no
                perfil.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-ink-100 bg-surface">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-ink-400 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© {new Date().getFullYear()} {APP_NAME}</p>
          <p>
            Ao enviar material você declara ter o direito de compartilhá-lo.
          </p>
        </div>
      </footer>
    </div>
  );
}
