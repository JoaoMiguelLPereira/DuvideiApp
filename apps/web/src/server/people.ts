import { prisma, type Prisma } from "@respondeaki/db";

import { MIN_PEOPLE_QUERY } from "@/lib/people-search";
import { getAvatarUrls } from "@/server/avatars";

export { MIN_PEOPLE_QUERY };

export type Person = {
  name: string;
  handle: string;
  institution: string | null;
  course: string | null;
  avatarUrl: string | null;
  isFollowing: boolean;
};

const MAX_RESULTS = 20;
const MAX_LIST = 200;

// só o que o perfil público já mostra
const personSelect = (viewerId: string) =>
  ({
    id: true,
    name: true,
    handle: true,
    institution: { select: { name: true } },
    course: { select: { name: true } },
    followers: {
      where: { followerId: viewerId },
      select: { followerId: true },
    },
  }) satisfies Prisma.UserSelect;

type PersonRow = Prisma.UserGetPayload<{
  select: ReturnType<typeof personSelect>;
}>;

async function toPeople(users: PersonRow[]): Promise<Person[]> {
  if (users.length === 0) return [];
  const avatars = await getAvatarUrls(users.map((user) => user.id));

  return users.map((user) => ({
    name: user.name,
    handle: user.handle,
    institution: user.institution?.name ?? null,
    course: user.course?.name ?? null,
    avatarUrl: avatars.get(user.id) ?? null,
    isFollowing: user.followers.length > 0,
  }));
}

/** Busca por nome ou @. O e-mail não entra nem na busca. */
export async function searchPeople(
  query: string,
  viewerId: string,
): Promise<Person[]> {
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
    select: personSelect(viewerId),
  });

  return toPeople(users);
}

export type FollowList = "seguindo" | "seguidores";

/** Quem o usuário segue, ou quem segue o usuário. */
export async function listFollows(
  userId: string,
  list: FollowList,
): Promise<Person[]> {
  const users = await prisma.user.findMany({
    where:
      list === "seguindo"
        ? { followers: { some: { followerId: userId } } }
        : { following: { some: { followingId: userId } } },
    orderBy: [{ name: "asc" }, { id: "asc" }],
    take: MAX_LIST,
    select: personSelect(userId),
  });

  return toPeople(users);
}
