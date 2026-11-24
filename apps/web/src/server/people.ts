import { prisma } from "@respondeaki/db";

import { getAvatarUrls } from "@/server/avatars";

export type Person = {
  name: string;
  handle: string;
  institution: string | null;
  course: string | null;
  avatarUrl: string | null;
};

export const MIN_PEOPLE_QUERY = 2;
const MAX_RESULTS = 20;

/**
 * Busca por nome ou @. Só devolve o que o perfil público já mostra — o e-mail
 * não entra nem na busca.
 */
export async function searchPeople(query: string): Promise<Person[]> {
  // % e _ são curingas do LIKE
  const text = query.trim().replace(/^@/, "").replace(/[%_\\]/g, "").slice(0, 60);
  if (text.length < MIN_PEOPLE_QUERY) return [];

  const users = await prisma.user.findMany({
    where: {
      OR: [
        { name: { contains: text, mode: "insensitive" } },
        // o @ não tem acento: "joão" também acha "joao.silva"
        {
          handle: {
            contains: text
              .normalize("NFD")
              .replace(/[̀-ͯ]/g, "")
              .toLowerCase()
              .replace(/\s+/g, "."),
          },
        },
      ],
    },
    orderBy: [{ name: "asc" }, { id: "asc" }],
    take: MAX_RESULTS,
    select: {
      id: true,
      name: true,
      handle: true,
      institution: { select: { name: true } },
      course: { select: { name: true } },
    },
  });

  const avatars = await getAvatarUrls(users.map((user) => user.id));

  return users.map((user) => ({
    name: user.name,
    handle: user.handle,
    institution: user.institution?.name ?? null,
    course: user.course?.name ?? null,
    avatarUrl: avatars.get(user.id) ?? null,
  }));
}
