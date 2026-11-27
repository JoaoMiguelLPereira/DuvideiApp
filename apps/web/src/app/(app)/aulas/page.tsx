import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { buttonClass } from "@/components/ui/button";
import {
  areas,
  countCourseExercises,
  coursesOf,
  findArea,
  findInstitution,
} from "@/content/aulas";
import { getCurrentUser } from "@/lib/session";
import { cn } from "@/lib/utils";
import { getUserProfileData } from "@/server/users";

export const metadata: Metadata = { title: "Aulas" };

type SearchParams = Promise<{
  area?: string | string[];
  versao?: string | string[];
}>;

export default async function AulasPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const [params, profile] = await Promise.all([
    searchParams,
    getUserProfileData(user.id),
  ]);
  const area =
    (typeof params.area === "string" ? findArea(params.area) : undefined) ??
    areas[0];

  // a faculdade do perfil, se ela tiver aulas próprias nesta área
  const mine = findInstitution(profile?.institution?.slug);
  const hasMine = mine !== undefined && coursesOf(area.slug, mine.slug).length > 0;
  const institution = hasMine && params.versao !== "geral" ? mine : undefined;
  const courses = coursesOf(area.slug, institution?.slug ?? null);
  const query = (versao: string) => `/aulas?area=${area.slug}&versao=${versao}`;

  return (
    <div className="grid gap-6 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-10">
      <nav aria-label="Áreas" className="md:pt-12">
        <ul className="flex gap-2 overflow-x-auto md:flex-col">
          {areas.map((item) => {
            const active = item.slug === area.slug;
            return (
              <li key={item.slug}>
                <Link
                  href={`/aulas?area=${item.slug}`}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-3 rounded-xl py-2 pl-2 pr-4 text-sm font-medium transition-colors",
                    active
                      ? "bg-brand-50 text-link-700"
                      : "text-ink-600 hover:bg-ink-100",
                  )}
                >
                  <span
                    aria-hidden
                    className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-600 font-serif text-xl text-white"
                  >
                    {item.symbol}
                  </span>
                  <span className="min-w-0">{item.title}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <section aria-labelledby="titulo-area">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1
              id="titulo-area"
              className="text-2xl font-semibold tracking-tight text-ink-900"
            >
              {area.title}
              {institution ? ` da ${institution.short}` : ""}
            </h1>
            <p className="mt-1 text-sm text-ink-500">
              {institution
                ? `Organizado como a ${institution.short} cobra. Explicação primeiro, exercícios no fim.`
                : "Cada matéria tem a explicação primeiro e os exercícios no fim, do mais fácil ao mais difícil."}
            </p>
          </div>

          {hasMine ? (
            <nav aria-label="Versão das aulas" className="flex gap-2">
              <Link
                href={query(mine.slug)}
                aria-current={institution ? "page" : undefined}
                className={buttonClass(institution ? "primary" : "secondary", "sm")}
              >
                {mine.short}
              </Link>
              <Link
                href={query("geral")}
                aria-current={institution ? undefined : "page"}
                className={buttonClass(institution ? "secondary" : "primary", "sm")}
              >
                Geral
              </Link>
            </nav>
          ) : null}
        </div>

        {!hasMine && profile?.institution && courses.length > 0 ? (
          <p className="mt-3 rounded-xl bg-ink-100 px-4 py-2 text-xs text-ink-600">
            Ainda não temos aulas no formato da {profile.institution.name}. Estas
            valem para todas as faculdades.
          </p>
        ) : null}

        {courses.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-ink-200 px-6 py-12 text-center">
            <span aria-hidden className="font-serif text-5xl leading-none text-ink-300">
              {area.symbol}
            </span>
            <p className="mt-3 text-sm font-medium text-ink-700">Em breve</p>
            <p className="mt-1 text-sm text-ink-500">
              As aulas de {area.title} ainda estão sendo preparadas.
            </p>
          </div>
        ) : null}

        <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {courses.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/aulas/${item.slug}`}
                className="flex h-full min-h-40 flex-col items-center justify-center gap-2 rounded-2xl bg-brand-600 px-3 py-5 text-center text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              >
                <span aria-hidden className="font-serif text-5xl leading-none">
                  {area.symbol}
                </span>
                <span className="text-sm font-bold uppercase tracking-wide">
                  {item.title}
                </span>
                <span className="text-xs text-white/80">
                  {institution ? `${institution.short} · ` : ""}
                  {item.lessons.length} aulas · {countCourseExercises(item)}{" "}
                  questões
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
