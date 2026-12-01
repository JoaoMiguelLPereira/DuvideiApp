import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { buttonClass } from "@/components/ui/button";
import { areas, findInstitution } from "@/content/aulas";
import { deckCoursesOf, deckOf } from "@/content/flashcards";
import { getCurrentUser } from "@/lib/session";
import { getDueCounts } from "@/server/flashcards";
import { getUserProfileData } from "@/server/users";

export const metadata: Metadata = { title: "Flashcards" };

type SearchParams = Promise<{ versao?: string | string[] }>;

export default async function FlashcardsPage({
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

  // como nas aulas: a versão da faculdade do perfil, se houver
  const mine = findInstitution(profile?.institution?.slug);
  const hasMine = mine !== undefined && deckCoursesOf(mine.slug).length > 0;
  const institution = hasMine && params.versao !== "geral" ? mine : undefined;
  const courses = deckCoursesOf(institution?.slug ?? null);
  const counts = await getDueCounts(
    user.id,
    courses.map((course) => ({ slug: course.slug, cards: deckOf(course) })),
  );
  const totalDue = [...counts.values()].reduce((sum, item) => sum + item.due, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-ink-900">
            Flashcards
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-ink-500">
            Fórmulas e exemplos das aulas em cartões. Vire, diga se lembrou, e o
            cartão volta na hora certa: errou, volta em minutos; acertou, cada
            vez mais tarde.
          </p>
          {totalDue > 0 ? (
            <p className="mt-2 text-sm font-medium text-link-700">
              {totalDue}{" "}
              {totalDue === 1 ? "cartão para revisar" : "cartões para revisar"} hoje.
            </p>
          ) : null}
        </div>

        {hasMine ? (
          <nav aria-label="Versão" className="flex gap-2">
            <Link
              href={`/flashcards?versao=${mine.slug}`}
              aria-current={institution ? "page" : undefined}
              className={buttonClass(institution ? "primary" : "secondary", "sm")}
            >
              {mine.short}
            </Link>
            <Link
              href="/flashcards?versao=geral"
              aria-current={institution ? undefined : "page"}
              className={buttonClass(institution ? "secondary" : "primary", "sm")}
            >
              Geral
            </Link>
          </nav>
        ) : null}
      </div>

      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {courses.map((course) => {
          const area = areas.find((item) => item.slug === course.area);
          const count = counts.get(course.slug);
          const seen = count ? count.total - count.fresh : 0;
          return (
            <li key={course.slug}>
              <Link
                href={`/flashcards/${course.slug}`}
                className="relative flex h-full min-h-40 flex-col items-center justify-center gap-2 rounded-2xl bg-brand-600 px-3 py-5 text-center text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              >
                {count && count.due > 0 ? (
                  <span className="absolute right-3 top-3 rounded-full bg-white px-2 py-0.5 text-xs font-bold text-brand-700">
                    {count.due} para hoje
                  </span>
                ) : null}
                <span aria-hidden className="font-serif text-5xl leading-none">
                  {area?.symbol ?? "•"}
                </span>
                <span className="text-sm font-bold uppercase tracking-wide">
                  {course.title}
                </span>
                <span className="text-xs text-white/80">
                  {count?.total ?? 0} cartões
                  {seen > 0 ? ` · ${seen} já vistos` : ""}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
