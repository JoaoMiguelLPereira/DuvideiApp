import type { Metadata } from "next";
import Link from "next/link";

import { buttonClass } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import { StartTourButton } from "./start-tour-button";

export const metadata: Metadata = { title: "Tutorial" };

const SECTIONS: { title: string; href: string; action: string; steps: string[] }[] = [
  {
    title: "1. Monte sua grade de horários",
    href: "/painel#grade",
    action: "Abrir a grade",
    steps: [
      "No Painel, em Grade de horários, clique num horário para adicionar a aula. Escolha a matéria (ou digite uma nova) e marque vários dias de uma vez.",
      "Use \"+ Outra atividade\" para estágio, academia, curso de idioma: o cronograma de estudos desvia delas.",
      "Com as matérias cadastradas, elas aparecem primeiro no cronômetro, na agenda e no cronograma.",
    ],
  },
  {
    title: "2. Monte seu cronograma de estudos",
    href: "/cronograma",
    action: "Abrir Cronograma",
    steps: [
      "No Painel › Cronograma de estudos, use \"Gerar automaticamente\": diga quantas horas quer por semana, os dias e a janela em que está livre.",
      "O site divide o tempo entre as matérias, sem bater com as aulas, e dá mais tempo para quem tem prova ou trabalho perto na agenda.",
      "Ajuste à vontade: clique num bloco para mudar o horário, a matéria ou o assunto, ou num horário vazio para criar outro.",
      "Acompanhe em \"Planejado x estudado\": o tempo do cronômetro de cada matéria conta automaticamente.",
    ],
  },
  {
    title: "3. Estude com o cronômetro",
    href: "/painel",
    action: "Abrir Painel",
    steps: [
      "No Painel, escolha a matéria e aperte play. Pode pausar e retomar; o modo Pomodoro alterna estudo e pausa.",
      "Ao terminar, a sessão entra nas suas estatísticas (hoje, semana) e pode ser publicada no feed. Postar uma sessão de 10 min ou mais (ou fazer flashcards) acende o 🔥 do dia e mantém sua sequência.",
      "Defina uma meta semanal em \"Seu ritmo\" para ver quanto falta.",
    ],
  },
  {
    title: "4. Anote provas e trabalhos na agenda",
    href: "/painel#agenda",
    action: "Abrir Agenda",
    steps: [
      "Na Agenda do Painel, adicione a prova, o trabalho ou a lista com a data e a matéria.",
      "Os compromissos próximos aparecem em destaque, e o cronograma automático usa essas datas.",
    ],
  },
  {
    title: "5. Aprenda com aulas e provas anteriores",
    href: "/aulas",
    action: "Abrir Aulas",
    steps: [
      "Em Aulas, escolha a faculdade e a matéria. Cada aula explica o conteúdo com exemplos resolvidos.",
      "Na aba Provas anteriores, tente cada questão antes e só depois abra a resolução passo a passo.",
      "Marque as aulas como feitas para acompanhar o progresso.",
    ],
  },
  {
    title: "6. Revise com flashcards",
    href: "/flashcards",
    action: "Abrir Flashcards",
    steps: [
      "Os cartões saem das aulas. Responda de cabeça, vire o cartão e diga se acertou.",
      "O site agenda a próxima revisão: o que você erra volta logo, o que acerta demora mais.",
    ],
  },
  {
    title: "7. Estude em grupo",
    href: "/grupos",
    action: "Abrir Grupos",
    steps: [
      "Em Grupos, crie um grupo (pode escolher a matéria) e copie o link do convite para mandar aos amigos.",
      "No grupo tem mural de mensagens, quem está estudando agora e o ranking de horas dos últimos 7 dias.",
      "Não quer mostrar seu tempo? Desligue em Configurações, dentro do grupo.",
    ],
  },
  {
    title: "8. Biblioteca e feed",
    href: "/biblioteca",
    action: "Abrir Biblioteca",
    steps: [
      "Na Biblioteca, ache provas, listas e resumos em PDF de outros estudantes; salve e curta os melhores.",
      "Em Enviar PDF, compartilhe os seus materiais com a galera.",
      "No Feed, publique sessões de estudo, siga pessoas e acompanhe o que estão estudando.",
    ],
  },
];

export default function TutorialPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="space-y-3">
        <h1 className="text-2xl font-semibold tracking-tight text-ink-900">Como usar o Fokar</h1>
        <p className="text-sm text-ink-500">
          O guia das funções principais. Prefere ver na prática? O tour guiado passa por cada página e mostra onde
          clicar.
        </p>
        <div className="flex flex-wrap gap-2">
          <StartTourButton />
          <Link href="/avaliar?de=/tutorial" className={buttonClass("secondary", "md")}>
            O que pode melhorar?
          </Link>
        </div>
      </div>

      <ol className="space-y-4">
        {SECTIONS.map((section) => (
          <li key={section.title}>
            <Card>
              <CardContent className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-base font-semibold text-ink-900">{section.title}</h2>
                  <Link href={section.href} className={buttonClass("ghost", "sm")}>
                    {section.action} →
                  </Link>
                </div>
                <ul className="list-disc space-y-1.5 pl-5 text-sm text-ink-600">
                  {section.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </li>
        ))}
      </ol>

      <Card>
        <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold text-ink-900">Ficou alguma dúvida ou tem uma ideia?</p>
            <p className="text-sm text-ink-500">Conte pra gente o que pode melhorar. Toda avaliação é lida.</p>
          </div>
          <Link href="/avaliar?de=/tutorial" className={buttonClass("primary", "sm")}>
            Avaliar o site
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
