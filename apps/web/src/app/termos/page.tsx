import type { Metadata } from "next";
import Link from "next/link";

import { SiteHeader } from "@/components/site-header";
import { APP_NAME } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description: `Regras de utilização da plataforma ${APP_NAME}.`,
};

export default function TermosPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6 sm:py-14">
        <div className="mb-8">
          <Link
            href="/"
            className="text-sm font-medium text-link-700 hover:underline"
          >
            ← Voltar ao início
          </Link>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">
            Termos de Uso
          </h1>
          <p className="mt-1 text-sm text-ink-500">
            Última atualização: dezembro de 2026 · {APP_NAME}
          </p>
        </div>

        <article className="space-y-6 rounded-2xl bg-surface p-6 text-sm leading-relaxed text-ink-700 shadow-sm ring-1 ring-ink-200/70 sm:p-8">
          <section className="space-y-2">
            <h2 className="text-base font-semibold text-ink-900">
              1. Sobre a plataforma
            </h2>
            <p>
              O {APP_NAME} é um ambiente colaborativo de apoio ao estudo
              universitário que reúne aulas interativas, exercícios resolvidos,
              flashcards, cronômetro de estudo, organização de matérias, dúvidas
              da turma e biblioteca de arquivos em PDF. Ao criar uma conta ou
              acessar a plataforma, você concorda com estes Termos de Uso e com
              a nossa{" "}
              <Link
                href="/privacidade"
                className="font-medium text-link-700 hover:underline"
              >
                Política de Privacidade
              </Link>
              .
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-ink-900">
              2. Conta e responsabilidade do usuário
            </h2>
            <p>
              Você é responsável por manter a confidencialidade da sua conta e
              pelas ações realizadas com ela. Ao se cadastrar com e-mail ou via
              Google, compromete-se a fornecer informações verdadeiras e a não se
              passar por outra pessoa ou instituição.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-ink-900">
              3. Materiais enviados e propriedade intelectual
            </h2>
            <p>
              Ao enviar resumos, listas, provas ou comentários para a
              plataforma, você mantém a autoria do seu conteúdo original e
              declara possuir direito ou autorização para compartilhá-lo na
              biblioteca colaborativa.
            </p>
            <p>
              Não é permitido publicar livros comerciais protegidos sem
              autorização, conteúdos ilícitos, ofensivos, spam ou materiais que
              violem direitos autorais de terceiros. Arquivos denunciados ou em
              desacordo com estes termos podem ser ocultados ou removidos pela
              moderação.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-ink-900">
              4. Uso aceitável e integridade do serviço
            </h2>
            <p>
              Para garantir a disponibilidade da plataforma a todos os
              estudantes, é proibido realizar coleta automatizada em massa
              (<em>web scraping</em>), tentar contornar limites de requisição ou
              explorar vulnerabilidades nos servidores e rotas da aplicação. O
              descumprimento pode resultar em limitação temporária ou suspensão
              da conta.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-ink-900">
              5. Alterações e disponibilidade
            </h2>
            <p>
              Os conteúdos acadêmicos e recursos da plataforma têm caráter
              educacional de apoio e podem ser atualizados ou descontinuados sem
              aviso prévio. Estes Termos podem ser atualizados periodicamente; o
              uso contínuo da plataforma após mudanças indica ciência das
              condições vigentes.
            </p>
          </section>
        </article>
      </main>

      <footer className="border-t border-ink-100 bg-surface">
        <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-sm text-ink-400 sm:px-6">
          <p>© {new Date().getFullYear()} {APP_NAME}</p>
          <div className="flex items-center gap-4">
            <Link href="/privacidade" className="hover:text-ink-700 hover:underline">
              Privacidade
            </Link>
            <Link href="/termos" className="font-medium text-ink-600 hover:underline">
              Termos de Uso
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
