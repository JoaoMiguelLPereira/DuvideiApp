import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { Avatar } from "@/components/avatar";
import { buttonClass } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/form";
import { getCurrentUser } from "@/lib/session";
import { MIN_PEOPLE_QUERY, searchPeople } from "@/server/people";

export const metadata: Metadata = { title: "Pessoas" };

type SearchParams = Promise<{ q?: string | string[] }>;

export default async function PessoasPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const raw = (await searchParams).q;
  const query = typeof raw === "string" ? raw.trim().slice(0, 60) : "";
  const people = query ? await searchPeople(query) : [];

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-ink-900">
          Pessoas
        </h1>
        <p className="mt-1 text-sm text-ink-500">
          Ache alguém pelo nome ou pelo @.
        </p>
      </div>

      <form method="get" className="flex gap-2">
        <Input
          type="search"
          name="q"
          defaultValue={query}
          minLength={MIN_PEOPLE_QUERY}
          maxLength={60}
          required
          placeholder="Ex.: Maria ou @maria.silva"
          aria-label="Buscar pessoas"
        />
        <button type="submit" className={buttonClass("primary", "md")}>
          Buscar
        </button>
      </form>

      {query ? (
        people.length === 0 ? (
          <p className="py-6 text-center text-sm text-ink-500">
            Ninguém encontrado para “{query}”.
          </p>
        ) : (
          <Card>
            <CardContent className="py-2">
              <ul className="divide-y divide-ink-100">
                {people.map((person) => (
                  <li key={person.handle}>
                    <Link
                      href={`/u/${person.handle}`}
                      className="flex items-center gap-3 py-3"
                    >
                      <Avatar
                        src={person.avatarUrl}
                        name={person.name}
                        className="size-10 rounded-xl text-sm"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-ink-900">
                          {person.name}
                        </p>
                        <p className="truncate text-xs text-ink-400">
                          @{person.handle}
                          {[person.course, person.institution]
                            .filter(Boolean)
                            .map((text) => ` · ${text}`)
                            .join("")}
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )
      ) : null}
    </div>
  );
}
