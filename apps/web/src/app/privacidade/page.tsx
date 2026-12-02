import type { Metadata } from "next";
import Link from "next/link";

import { SiteHeader } from "@/components/site-header";
import { APP_NAME } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: `Como o ${APP_NAME} coleta, usa e protege seus dados pessoais e de conta.`,
};

export default function PrivacidadePage() {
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
            Política de Privacidade
          </h1>
          <p className="mt-1 text-sm text-ink-500">
            Última atualização: dezembro de 2026 · {APP_NAME}
          </p>
        </div>

        <article className="space-y-6 rounded-2xl bg-surface p-6 text-sm leading-relaxed text-ink-700 shadow-sm ring-1 ring-ink-200/70 sm:p-8">
          <section className="space-y-2">
            <h2 className="text-base font-semibold text-ink-900">
              1. Quais dados coletamos
            </h2>
            <p>
              Para criar e manter sua conta no {APP_NAME}, tratamos apenas as
              informações necessárias ao funcionamento da plataforma:
            </p>
            <ul className="list-disc space-y-1 pl-5 text-ink-600">
              <li>
                <strong>Dados de conta e login:</strong> nome, endereço de
                e-mail, nome de usuário (<code>@handle</code>) e, quando você
                opta por senha, o hash criptográfico da senha (nunca guardamos
                sua senha em texto puro).
              </li>
              <li>
                <strong>Login com Google (OAuth):</strong> ao usar “Continuar
                com Google”, solicitamos apenas os escopos básicos{" "}
                <code>openid</code>, <code>email</code> e <code>profile</code>{" "}
                para receber seu nome, seu e-mail e a confirmação de que o
                e-mail foi verificado pelo Google. Não acessamos sua agenda,
                Drive, contatos ou e-mails do Gmail.
              </li>
              <li>
                <strong>Dados acadêmicos e de estudo:</strong> faculdade, curso,
                matérias, grade de horários, metas, sessões do cronômetro,
                progresso nas aulas, revisões de flashcards, publicações no feed
                e PDFs que você decidir enviar.
              </li>
              <li>
                <strong>Registros técnicos:</strong> endereço IP e cabeçalhos
                básicos usados temporariamente para segurança da sessão e
                proteção contra acessos automatizados abusivos.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-ink-900">
              2. Como usamos esses dados
            </h2>
            <p>Utilizamos seus dados exclusivamente para:</p>
            <ul className="list-disc space-y-1 pl-5 text-ink-600">
              <li>autenticar sua conta e manter sua sessão ativa com segurança;</li>
              <li>
                exibir aulas, provas e materiais compatíveis com a sua
                faculdade e curso;
              </li>
              <li>
                salvar seu progresso de estudo, histórico de cronômetro e fila
                de revisão espaçada;
              </li>
              <li>
                viabilizar interações da comunidade (dúvidas, comentários,
                curtidas, seguidores e biblioteca colaborativa);
              </li>
              <li>
                prevenir spam, fraudes e raspagem automatizada da plataforma.
              </li>
            </ul>
            <p>
              Não vendemos seus dados pessoais nem compartilhamos informações
              recebidas via login com o Google com terceiros para fins
              publicitários.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-ink-900">
              3. Cookies e armazenamento local
            </h2>
            <p>
              Utilizamos cookies estritamente necessários para autenticação e
              segurança da sessão, além de armazenamento local no navegador para
              lembrar sua preferência de tema (claro ou escuro) e o estado do
              cronômetro enquanto você estuda.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-ink-900">
              4. Compartilhamento e visibilidade
            </h2>
            <p>
              Seu perfil público (nome, <code>@handle</code>, faculdade, curso e
              estatísticas compartilhadas), suas publicações no feed e os
              materiais aprovados que você enviar para a biblioteca ficam
              visíveis para outros estudantes na plataforma. Seu e-mail e
              configurações privadas nunca são exibidos publicamente.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-ink-900">
              5. Retenção e seus direitos (LGPD)
            </h2>
            <p>
              Mantemos seus dados enquanto sua conta estiver ativa. Você pode
              atualizar informações de perfil e preferências diretamente na área
              de perfil a qualquer momento, bem como revogar o acesso do{" "}
              {APP_NAME} nas configurações da sua Conta Google. Para solicitar
              remoção de dados ou tirar dúvidas sobre privacidade, entre em
              contato pelo canal de suporte indicado na página da sua turma ou
              pelos canais oficiais do projeto.
            </p>
          </section>
        </article>
      </main>

      <footer className="border-t border-ink-100 bg-surface">
        <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-sm text-ink-400 sm:px-6">
          <p>© {new Date().getFullYear()} {APP_NAME}</p>
          <div className="flex items-center gap-4">
            <Link href="/privacidade" className="font-medium text-ink-600 hover:underline">
              Privacidade
            </Link>
            <Link href="/termos" className="hover:text-ink-700 hover:underline">
              Termos de Uso
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
