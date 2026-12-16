import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { FlashcardsCta } from "@/components/flashcards-cta";
import { RateLimitNotice } from "@/components/rate-limit-notice";
import { ScrollActiveIntoView } from "@/components/scroll-active-into-view";
import { buttonClass } from "@/components/ui/button";
import {
  areas,
  countCourseExercises,
  coursesOf,
  findArea,
  findInstitution,
} from "@/content/aulas";
import { deckCoursesOf, deckOf } from "@/content/flashcards";
import { coursePath } from "@/lib/content-paths";
import { checkMaterialRateLimit } from "@/lib/material-guard";
import { getCurrentUser } from "@/lib/session";
import { cn } from "@/lib/utils";
import { getDueCounts } from "@/server/flashcards";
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

  const limit = await checkMaterialRateLimit(user.id);
  if (!limit.allowed) {
    return (
      <RateLimitNotice
        retryAfterSeconds={limit.retryAfterSeconds}
        backHref="/painel"
        backLabel="Voltar para o painel"
      />
    );
  }

  const [params, profile] = await Promise.all([
    searchParams,
    getUserProfileData(user.id),
  ]);
  const area =
    (typeof params.area === "string" ? findArea(params.area) : undefined) ??
    areas[0];

  // a faculdade do perfil, se ela tiver aulas próprias nesta área
  const mine = findInstitution(profile?.institution?.slug);
  const hasMine =
    mine !== undefined && coursesOf(area.slug, mine.slug).length > 0;
  const institution = hasMine && params.versao !== "geral" ? mine : undefined;
  const courses = coursesOf(area.slug, institution?.slug ?? null);
  const query = (versao: string) => `/aulas?area=${area.slug}&versao=${versao}`;

  // cartões para hoje, nos baralhos da faculdade do perfil (ou nos gerais)
  const deckInstitution =
    mine && deckCoursesOf(mine.slug).length > 0 ? mine.slug : null;
  const decks = deckCoursesOf(deckInstitution);
  const due = [
    ...(
      await getDueCounts(
        user.id,
        decks.map((course) => ({ slug: course.slug, cards: deckOf(course) })),
      )
    ).values(),
  ].reduce((sum, item) => sum + item.due, 0);

  return (
    <div className="grid gap-6 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-10">
      <nav aria-label="Áreas" className="min-w-0 md:pt-12">
        {/* no celular, uma faixa que rola de lado; da tela média para cima, coluna */}
        <ScrollActiveIntoView className="relative -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:mx-0 md:flex-col md:px-0 md:pb-0">
          {areas.map((item) => {
            const active = item.slug === area.slug;
            return (
              <li key={item.slug}>
                <Link
                  href={`/aulas?area=${item.slug}`}
                  prefetch={false}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full py-1.5 pl-1.5 pr-4 text-sm font-medium ring-1 ring-inset ring-ink-200 transition-colors md:gap-3 md:whitespace-normal md:rounded-xl md:py-2 md:pl-2 md:ring-0",
                    active
                      ? "bg-brand-50 text-link-700"
                      : "text-ink-600 hover:bg-ink-100",
                  )}
                >
                  <span
                    aria-hidden
                    className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-600 font-serif text-base text-white md:size-9 md:text-xl"
                  >
                    {item.symbol}
                  </span>
                  <span className="min-w-0 md:hidden">
                    {item.short ?? item.title}
                  </span>
                  <span className="hidden min-w-0 md:inline">{item.title}</span>
                </Link>
              </li>
            );
          })}
        </ScrollActiveIntoView>
      </nav>

      <section aria-labelledby="titulo-area" className="min-w-0">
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
                prefetch={false}
                aria-current={institution ? "page" : undefined}
                className={buttonClass(
                  institution ? "primary" : "secondary",
                  "sm",
                )}
              >
                {mine.short}
              </Link>
              <Link
                href={query("geral")}
                prefetch={false}
                aria-current={institution ? undefined : "page"}
                className={buttonClass(
                  institution ? "secondary" : "primary",
                  "sm",
                )}
              >
                Geral
              </Link>
            </nav>
          ) : null}
        </div>

        <div data-tour="flashcards" className="mt-5">
          <FlashcardsCta
            href="/flashcards"
            title="Flashcards"
            text={
              due > 0
                ? "Seus cartões de hoje estão esperando. Revise antes que a matéria esfrie."
                : "Fórmulas e exemplos das aulas em cartões, com revisão na hora certa."
            }
            due={due}
            action={due > 0 ? "Revisar agora" : "Abrir flashcards"}
          />
        </div>

        {!hasMine && profile?.institution && courses.length > 0 ? (
          <p className="mt-3 rounded-xl bg-ink-100 px-4 py-2 text-xs text-ink-600">
            Ainda não temos aulas no formato da {profile.institution.name}.
            Estas valem para todas as faculdades.
          </p>
        ) : null}

        {courses.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-ink-200 px-6 py-12 text-center">
            <span
              aria-hidden
              className="font-serif text-5xl leading-none text-ink-300"
            >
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
                href={coursePath(user.id, item.slug)}
                prefetch={false}
                className="group relative flex h-full min-h-42 flex-col items-center justify-center gap-2 overflow-hidden rounded-3xl bg-panel px-3 py-5 text-center text-white ring-1 ring-white/10 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              >
                <span
                  aria-hidden
                  className="fokar-orb pointer-events-none absolute -bottom-10 -right-10 size-36 rounded-full opacity-65 blur-xl transition-opacity group-hover:opacity-90"
                />
                <span
                  aria-hidden
                  className="relative z-10 font-serif text-5xl leading-none"
                >
                  {area.symbol}
                </span>
                <span className="relative z-10 text-sm font-bold uppercase tracking-wide">
                  {item.title}
                </span>
                <span className="relative z-10 text-xs text-white/75">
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
