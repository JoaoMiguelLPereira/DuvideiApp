import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { addTerms, dayKey, termOf, termSchema } from "@respondeaki/core";

import { SectionTabs, STUDY_TABS } from "@/components/section-tabs";
import { buttonClass } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getCurrentUser } from "@/lib/session";
import { listClassSlots } from "@/server/class-slots";
import { listSubjectsForSelect } from "@/server/documents";
import { listEnrollments } from "@/server/enrollments";

import { EnrollmentEditor } from "./enrollment-editor";
import { ScheduleGrid } from "./schedule-grid";

export const metadata: Metadata = { title: "Minhas matérias" };

type SearchParams = Promise<{ periodo?: string | string[] }>;

export default async function MateriasPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const current = termOf(dayKey(new Date()));
  const term = termSchema.catch(current).parse((await searchParams).periodo);

  const [enrolled, subjects, slots] = await Promise.all([
    listEnrollments(user.id, term),
    listSubjectsForSelect(user.id),
    listClassSlots(user.id, term),
  ]);

  const href = (value: string) =>
    value === current ? "/materias" : `/materias?periodo=${value}`;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Link
        href="/painel#materias"
        className="text-sm font-medium text-link-700 hover:underline"
      >
        ← Painel
      </Link>

      <SectionTabs items={STUDY_TABS} current="/materias" label="Matérias e cronograma" />

      <div data-tour="materias">
        <h1 className="text-2xl font-semibold tracking-tight text-ink-900">
          Minhas matérias
        </h1>
        <p className="mt-1 text-sm text-ink-500">
          As que você puxou no período. As do período atual aparecem primeiro no
          cronômetro, na agenda e no envio de PDF.
        </p>
      </div>

      <nav
        className="flex items-center justify-between gap-2"
        aria-label="Período"
      >
        <Link
          href={href(addTerms(term, -1))}
          className={buttonClass("secondary", "sm")}
        >
          ‹ {addTerms(term, -1)}
        </Link>
        <p className="text-base font-semibold text-ink-900">
          {term}
          {term === current ? (
            <span className="ml-2 text-xs font-normal text-ink-400">atual</span>
          ) : null}
        </p>
        <Link
          href={href(addTerms(term, 1))}
          className={buttonClass("secondary", "sm")}
        >
          {addTerms(term, 1)} ›
        </Link>
      </nav>

      <Card>
        <CardHeader>
          <CardTitle>Matérias de {term}</CardTitle>
          <CardDescription>
            {enrolled.length === 0
              ? "Nenhuma ainda. Escolha abaixo ou digite uma nova."
              : `${enrolled.length} ${enrolled.length === 1 ? "matéria" : "matérias"}`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <EnrollmentEditor
            key={term}
            term={term}
            enrolled={enrolled}
            subjects={subjects}
            withClasses={[...new Set(slots.map((slot) => slot.subjectId))]}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Grade de horários</CardTitle>
        </CardHeader>
        <CardContent>
          <ScheduleGrid
            key={term}
            term={term}
            enrolled={enrolled}
            slots={slots}
          />
        </CardContent>
      </Card>
    </div>
  );
}
