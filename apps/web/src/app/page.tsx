import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { HeroShowcase } from "@/components/hero-showcase";
import { SiteHeader } from "@/components/site-header";
import { buttonClass } from "@/components/ui/button";
import { APP_NAME } from "@/lib/brand";
import { HOME_PATH } from "@/lib/routes";
import { getCurrentUser } from "@/lib/session";

export const metadata: Metadata = {
  // "absolute": sem o sufixo do template; o nome do app vem primeiro, como na
  // tela de consentimento do OAuth do Google
  title: { absolute: `${APP_NAME} — aplicativo de estudos para universitários` },
  description: `${APP_NAME} é um aplicativo web gratuito de estudos para universitários: provas anteriores e resumos da sua faculdade, aulas, flashcards e cronômetro de estudo.`,
};

/** Dados estruturados: dizem ao Google o nome e a finalidade do app. */
const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: APP_NAME,
  url: process.env.NEXT_PUBLIC_APP_URL ?? "https://kfokar.com.br",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Web",
  inLanguage: "pt-BR",
  description:
    "Aplicativo web gratuito de estudos para universitários: provas anteriores e resumos, aulas, flashcards e cronômetro de estudo.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
};

const pillars = [
  {
    number: "01",
    title: "Biblioteca colaborativa de PDFs",
    description:
      "Provas antigas, listas resolvidas e resumos organizados por faculdade, curso e matéria.",
    tile: "bg-brand-600 text-white",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="size-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" />
        <path d="M5 17a3 3 0 0 1 3-3h11" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Cronômetro e ritmo de estudo",
    description:
      "Registre sessões livres ou Pomodoro, acompanhe horas por matéria e mantenha sua sequência.",
    tile: "bg-accent-500 text-white",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="size-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        aria-hidden
      >
        <circle cx="12" cy="13" r="7.5" />
        <path d="M12 9.5V13l2.5 2M10 2.5h4" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Aulas, flashcards e turma",
    description:
      "Teoria guiada com exercícios por nível, revisão espaçada e dúvidas resolvidas com colegas.",
    tile: "bg-panel text-white",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="size-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <rect x="3" y="7" width="14" height="13" rx="2" />
        <path d="M7 4h12a2 2 0 0 1 2 2v10" />
      </svg>
    ),
  },
];

export default async function HomePage() {
  // a apresentação é só para quem ainda não entrou
  if (await getCurrentUser()) redirect(HOME_PATH);

  return (
    <div className="flex min-h-dvh flex-col bg-ink-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
      />
      <SiteHeader />

      <main className="flex-1">
        {/* Hero assimétrico com paleta obsidiana, cobalto e coral */}
        <section className="relative overflow-hidden border-b border-ink-200/70">
          <div
            aria-hidden
            className="fokar-aura-bg pointer-events-none absolute inset-0 opacity-75"
          />
          <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 lg:py-20">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-ink-600">
                <span>{APP_NAME}</span>
                <span aria-hidden>·</span>
                <span>Aplicativo de estudos para universitários</span>
              </div>

              <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
                {APP_NAME}: estude com o material de quem{" "}
                <span className="text-brand-600 dark:text-brand-400">
                  já passou por isso
                </span>
                .
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-600 sm:text-lg">
                O {APP_NAME} é um aplicativo web gratuito de estudos para
                estudantes universitários. Ele reúne provas anteriores e resumos
                da sua faculdade, aulas interativas, flashcards e um cronômetro
                que transforma seu ritmo diário em progresso visível.
              </p>

              <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/cadastrar"
                  className={buttonClass(
                    "obsidian",
                    "lg",
                    "fokar-frost-btn w-full justify-between rounded-full pl-6 pr-2.5 sm:w-auto sm:gap-5",
                  )}
                >
                  <span>Começar gratuitamente</span>
                  <span
                    aria-hidden
                    className="grid size-8 place-items-center rounded-full bg-surface text-ink-900"
                  >
                    →
                  </span>
                </Link>
                <Link
                  href="/entrar"
                  className={buttonClass(
                    "secondary",
                    "lg",
                    "w-full rounded-full sm:w-auto",
                  )}
                >
                  Já tenho conta
                </Link>
              </div>

              <p className="mt-4 text-sm text-ink-500">
                Grátis para estudantes · Você mantém os créditos do material que
                envia ·{" "}
                <a href="#sobre" className="underline hover:text-ink-700">
                  Saiba o que é o {APP_NAME}
                </a>
              </p>
            </div>

            <div className="w-full">
              <HeroShowcase />
            </div>
          </div>
        </section>

        {/* Sobre o app: finalidade e uso de dados, visível sem login */}
        <section
          id="sobre"
          className="scroll-mt-20 border-b border-ink-200/70 bg-surface"
        >
          <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-ink-900">
                  O que é o {APP_NAME}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-600">
                  O {APP_NAME} (kfokar.com.br) é uma plataforma de estudos para
                  estudantes universitários brasileiros. Nele você organiza suas
                  matérias e horários, compartilha e encontra provas anteriores,
                  listas e resumos em PDF, estuda com aulas e flashcards, mede
                  seu tempo de estudo com um cronômetro e tira dúvidas com
                  colegas da sua faculdade.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-600">
                  O {APP_NAME} não gera imagens nem outros conteúdos com
                  inteligência artificial. Conteúdo íntimo, sexual ou que
                  desrespeite outras pessoas é proibido pelos{" "}
                  <Link href="/termos" className="text-brand-600 underline">
                    Termos de Uso
                  </Link>{" "}
                  e removido pela moderação.
                </p>
              </div>
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-ink-900">
                  Login com Google
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-600">
                  Você pode criar sua conta com e-mail e senha ou com o botão
                  “Continuar com Google”. No login com Google, o {APP_NAME}{" "}
                  recebe apenas seu nome, seu endereço de e-mail e a confirmação
                  de que ele foi verificado. Usamos esses dados só para criar e
                  identificar sua conta. Não acessamos Gmail, Drive, agenda ou
                  contatos, e não vendemos nem repassamos seus dados.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-600">
                  Os detalhes estão na{" "}
                  <Link
                    href="/privacidade"
                    className="text-brand-600 underline"
                  >
                    Política de Privacidade
                  </Link>
                  .
                </p>
              </div>
            </div>
            <div
              lang="en"
              className="mt-10 rounded-2xl border border-ink-200/80 p-5 text-sm leading-relaxed text-ink-600"
            >
              <h2 className="font-semibold text-ink-900">About {APP_NAME}</h2>
              <p className="mt-2">
                {APP_NAME} (kfokar.com.br) is a free web study app for Brazilian
                university students: a shared library of past exams and study
                notes, interactive lessons, flashcards, a study timer and study
                groups. Signing in with Google is optional and only gives us
                your name, email address and whether that email is verified,
                which we use solely to create and identify your account. We do
                not access Gmail, Drive, Calendar or Contacts, we do not sell or
                share Google user data, and {APP_NAME} does not generate images
                or any other content with AI. See our{" "}
                <Link href="/privacidade" className="text-brand-600 underline">
                  Privacy Policy
                </Link>{" "}
                and{" "}
                <Link href="/termos" className="text-brand-600 underline">
                  Terms of Service
                </Link>
                .
              </p>
            </div>
          </div>
        </section>
        {/* Pilares em bento limpo sem poluição visual */}
        <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-accent-600 dark:text-accent-400">
                Tudo conectado
              </p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">
                Organize seu semestre em um só lugar
              </h2>
            </div>
            <p className="max-w-md text-sm text-ink-500">
              Da teoria ao dia da prova, cada ferramenta conversa com suas
              matérias e seu horário.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3 md:gap-5">
            {pillars.map((pillar) => (
              <article
                key={pillar.number}
                className="flex flex-col justify-between rounded-2xl border border-ink-200/80 bg-surface p-6 transition-shadow hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`grid size-11 place-items-center rounded-2xl ${pillar.tile}`}
                    >
                      {pillar.icon}
                    </span>
                    <span className="font-mono text-xs font-medium text-ink-400">
                      {pillar.number}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-ink-900">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">
                    {pillar.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Fluxo em 3 passos */}
        <section className="border-y border-ink-200/70 bg-surface">
          <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-14 sm:grid-cols-3 sm:px-6">
            <div>
              <p className="font-mono text-2xl font-semibold text-brand-600 dark:text-brand-400">
                01.
              </p>
              <h3 className="mt-2 font-medium text-ink-900">Crie sua conta</h3>
              <p className="mt-1 text-sm text-ink-500">
                Informe sua faculdade e curso para liberar aulas e materiais
                alinhados à sua grade.
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold text-accent-500 dark:text-accent-400">
                02.
              </p>
              <h3 className="mt-2 font-medium text-ink-900">
                Envie o que você tem
              </h3>
              <p className="mt-1 text-sm text-ink-500">
                Provas antigas, resumos e listas com gabarito em PDF, separados
                por matéria e período.
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold text-ink-900">
                03.
              </p>
              <h3 className="mt-2 font-medium text-ink-900">
                Estude e acompanhe
              </h3>
              <p className="mt-1 text-sm text-ink-500">
                Use o cronômetro, revise com flashcards e acompanhe sua evolução
                diária no painel.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-ink-200/70 bg-surface">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-ink-400 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © {new Date().getFullYear()} {APP_NAME}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>
              Ao enviar material você declara ter o direito de compartilhá-lo.
            </span>
            <nav aria-label="Links legais" className="flex items-center gap-4">
              <Link
                href="/privacidade"
                className="hover:text-ink-700 hover:underline"
              >
                Privacidade
              </Link>
              <Link
                href="/termos"
                className="hover:text-ink-700 hover:underline"
              >
                Termos de Uso
              </Link>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
