import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { dayKey, termOf } from "@respondeaki/core";

import { SectionTabs, STUDY_TABS } from "@/components/section-tabs";
import { buttonClass } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentUser } from "@/lib/session";
import { listBusySlots } from "@/server/class-slots";
import { listEnrollments } from "@/server/enrollments";
import { getWeekProgress, listStudyBlocks } from "@/server/study-blocks";

import { PlanGenerator } from "./plan-generator";
import { Planner } from "./planner";
import { WeekProgressList } from "./week-progress";

export const metadata: Metadata = { title: "Cronograma de estudos" };

export default async function CronogramaPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const term = termOf(dayKey(new Date()));
  const [blocks, classes, subjects] = await Promise.all([
    listStudyBlocks(user.id),
    listBusySlots(user.id, term),
    listEnrollments(user.id, term),
  ]);
  const progress = await getWeekProgress(user.id, blocks);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Link
        href="/painel#grade"
        className="text-sm font-medium text-link-700 hover:underline"
      >
        ← Painel
      </Link>

      <SectionTabs items={STUDY_TABS} current="/cronograma" label="Matérias e cronograma" />

      <div data-tour="cronograma">
        <h1 className="text-2xl font-semibold tracking-tight text-ink-900">Cronograma de estudos</h1>
        <p className="mt-1 text-sm text-ink-500">
          Planeje a semana: quando e o que estudar, sem bater com as aulas da grade. O cronograma se repete toda
          semana, e o cronômetro mostra se você está cumprindo.
        </p>
      </div>

      {subjects.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-ink-600">
              Dica: monte a grade de {term} no Painel primeiro. Assim dá para escolher a matéria de cada bloco e gerar o
              cronograma automático.
            </p>
            <Link href="/painel#grade" className={buttonClass("primary", "sm")}>
              Montar a grade
            </Link>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Gerar automaticamente</CardTitle>
            <CardDescription>
              Diga quantas horas quer estudar e quando está livre. A gente divide entre as matérias de {term}, dando
              mais tempo para quem tem prova ou trabalho perto na agenda.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <PlanGenerator hasBlocks={blocks.length > 0} />
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Sua semana</CardTitle>
          <CardDescription>
            Em cinza, as aulas e atividades da grade de {term}. Em cor, seus blocos de estudo. Clique num horário vazio para
            adicionar ou num bloco para editar.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Planner blocks={blocks} classes={classes} subjects={subjects} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Esta semana: planejado x estudado</CardTitle>
          <CardDescription>
            O estudado vem do cronômetro (de segunda até hoje). Estude com a matéria escolhida no cronômetro para
            contar aqui.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <WeekProgressList progress={progress} />
        </CardContent>
      </Card>
    </div>
  );
}
