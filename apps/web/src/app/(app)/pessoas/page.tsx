import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { AffinityBadge } from "@/components/affinity-badge";
import { Avatar } from "@/components/avatar";
import { FollowButton } from "@/components/follow-button";
import { buttonClass } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/form";
import { getCurrentUser } from "@/lib/session";
import {
  listFollows,
  MIN_PEOPLE_QUERY,
  searchPeople,
  type FollowList,
} from "@/server/people";
import { FocaEmpty } from "@/components/foca";

export const metadata: Metadata = { title: "Pessoas" };

type SearchParams = Promise<{
  q?: string | string[];
  lista?: string | string[];
}>;

const LISTS: { key: FollowList; label: string; empty: string }[] = [
  {
    key: "amigos",
    label: "Amigos",
    empty:
      "Ainda sem amigos. Quando você segue alguém e a pessoa segue você de volta, vocês viram amigos.",
  },
  {
    key: "seguindo",
    label: "Seguindo",
    empty: "Você ainda não segue ninguém. Busque alguém acima.",
  },
  {
    key: "seguidores",
    label: "Seguidores",
    empty: "Ninguém segue você ainda.",
  },
];

export default async function PessoasPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const params = await searchParams;
  const query = typeof params.q === "string" ? params.q.trim().slice(0, 60) : "";
  const list =
    LISTS.find((item) => item.key === params.lista) ??
    LISTS.find((item) => item.key === "seguindo")!;

  const people = query
    ? await searchPeople(query, user.id)
    : await listFollows(user.id, list.key);

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <div>
        <Link
          href="/feed"
          className="text-sm font-medium text-link-700 hover:underline"
        >
          ← Feed
        </Link>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-ink-900">
          Pessoas
        </h1>
        <p className="mt-1 text-sm text-ink-500">
          Ache alguém pelo nome ou pelo @.
        </p>
      </div>

      <form method="get" action="/pessoas" className="flex gap-2">
        <Input
          key={query}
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

      <nav className="flex gap-2" aria-label="Listas de pessoas">
        {LISTS.map((item) => {
          const active = !query && item.key === list.key;
          return (
            <Link
              key={item.key}
              href={`/pessoas?lista=${item.key}`}
              aria-current={active ? "page" : undefined}
              className={buttonClass(active ? "primary" : "secondary", "sm")}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      {people.length === 0 ? (
        <FocaEmpty mood={query ? "pensando" : "triste"}>
          {query ? `Ninguém encontrado para “${query}”.` : list.empty}
        </FocaEmpty>
      ) : (
        <Card>
          <CardContent className="py-2">
            <ul className="divide-y divide-ink-100">
              {people.map((person) => (
                <li key={person.handle} className="flex items-center gap-3">
                  <Link
                    href={`/u/${person.handle}`}
                    className="flex min-w-0 flex-1 items-center gap-3 py-3"
                  >
                    <Avatar
                      src={person.avatarUrl}
                      name={person.name}
                      className="size-10 rounded-xl text-sm"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="flex min-w-0 items-center gap-2 text-sm font-medium text-ink-900">
                        <span className="truncate">{person.name}</span>
                        <AffinityBadge affinity={person.affinity} />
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
                  {person.handle === user.handle ? (
                    <span className="shrink-0 text-xs text-ink-400">Você</span>
                  ) : (
                    <FollowButton
                      handle={person.handle}
                      name={person.name}
                      isFollowing={person.isFollowing}
                      followsYou={person.followsYou}
                    />
                  )}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
