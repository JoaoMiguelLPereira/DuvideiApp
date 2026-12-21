import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { prisma } from "@respondeaki/db";

import { courses, findInstitution } from "@/content/aulas";
import { getCurrentUser } from "@/lib/session";
import { safeDecode } from "@/lib/utils";
import { getAvatarUrl } from "@/server/avatars";
import { listSubjectsForSelect } from "@/server/documents";
import { listDuelCourses } from "@/server/duels";

import { ChatThread } from "./chat-thread";

type Params = Promise<{ handle: string }>;

async function findPerson(handle: string) {
  return prisma.user.findUnique({
    where: { handle: safeDecode(handle).toLowerCase() },
    select: { id: true, name: true, handle: true },
  });
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const person = await findPerson((await params).handle);
  return { title: person ? `Mensagens · ${person.name}` : "Mensagens" };
}

export default async function ThreadPage({ params }: { params: Params }) {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const person = await findPerson((await params).handle);
  if (!person) notFound();
  if (person.id === user.id) redirect("/mensagens");

  const [avatarUrl, subjects, faculdades] = await Promise.all([
    getAvatarUrl(person.id),
    listSubjectsForSelect(user.id),
    prisma.user.findMany({
      where: { id: { in: [user.id, person.id] } },
      select: { id: true, institution: { select: { slug: true } } },
    }),
  ]);

  // duelo: as matérias da faculdade de cada um (quando ela tem aulas
  // próprias) e as gerais, em vez de todas as faculdades do site
  const firstName = person.name.split(" ")[0] || person.name;
  const groups: { label: string; institution: string | null }[] = [];
  for (const [id, label] of [
    [user.id, "Da sua faculdade"],
    [person.id, `Da faculdade de ${firstName}`],
  ] as const) {
    const slug = faculdades.find((row) => row.id === id)?.institution?.slug;
    const institution = findInstitution(slug);
    if (
      !institution ||
      groups.some((group) => group.institution === institution.slug) ||
      !courses.some((course) => course.institution === institution.slug)
    ) {
      continue;
    }
    groups.push({
      label: `${label} (${institution.short})`,
      institution: institution.slug,
    });
  }
  groups.push({ label: "Geral", institution: null });

  return (
    <ChatThread
      // trocar de conversa recomeça a tela do zero
      key={person.handle}
      other={{ name: person.name, handle: person.handle, avatarUrl }}
      subjects={subjects}
      duelCourses={listDuelCourses(groups)}
    />
  );
}
