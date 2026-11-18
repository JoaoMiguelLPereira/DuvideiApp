import { auth } from "./auth";

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  handle: string;
  role: "USER" | "MODERATOR" | "ADMIN";
  image?: string | null;
};

export async function getCurrentUser(): Promise<SessionUser | null> {
  const session = await auth();
  if (!session?.user?.id) return null;

  return {
    id: session.user.id,
    name: session.user.name ?? "",
    email: session.user.email ?? "",
    handle: session.user.handle,
    role: session.user.role,
    image: session.user.image,
  };
}

export function isModerator(
  user: Pick<SessionUser, "role"> | null,
): boolean {
  return user?.role === "MODERATOR" || user?.role === "ADMIN";
}
