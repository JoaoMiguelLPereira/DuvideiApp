import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { prisma } from "@respondeaki/db";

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

  const [avatarUrl, subjects] = await Promise.all([
    getAvatarUrl(person.id),
    listSubjectsForSelect(user.id),
  ]);

  return (
    <ChatThread
      // trocar de conversa recomeça a tela do zero
      key={person.handle}
      other={{ name: person.name, handle: person.handle, avatarUrl }}
      subjects={subjects}
      duelCourses={listDuelCourses()}
    />
  );
}
