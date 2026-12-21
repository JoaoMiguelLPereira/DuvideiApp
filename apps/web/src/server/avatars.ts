import { cache } from "react";

import { MAX_AVATAR_BYTES } from "@respondeaki/core";
import { prisma } from "@respondeaki/db";

import { detectImageType } from "@/lib/images";
import {
  BLOCKED_IMAGE_MESSAGE,
  fileAutomaticReport,
  moderateImage,
} from "@/server/image-moderation";
import { ProfileError } from "@/server/users";

/**
 * A foto fica em `User.image` como data URL (JPEG/PNG/WebP de até 150 KB, já
 * reduzida no browser). Nunca vai para o HTML nem para o cookie de sessão:
 * quem exibe usa a URL de `getAvatarUrl`.
 */
const DATA_URL = /^data:(image\/(?:jpeg|png|webp));base64,(.+)$/;

export async function setAvatar(userId: string, bytes: Buffer): Promise<void> {
  if (bytes.byteLength > MAX_AVATAR_BYTES) {
    throw new ProfileError("A foto é grande demais.", 413);
  }

  const type = detectImageType(bytes);
  if (!type) throw new ProfileError("Envie uma imagem JPG, PNG ou WebP.", 422);

  // bloqueada nem é salva; na dúvida salva e manda a conta para a fila
  // (com a API fora do ar a foto passa, para não travar o perfil)
  const moderation = await moderateImage(bytes, type);
  if (moderation.verdict === "block") {
    console.warn("[avatar] foto bloqueada:", userId, moderation.reasons.join("; "));
    throw new ProfileError(BLOCKED_IMAGE_MESSAGE, 422);
  }

  await prisma.user.update({
    where: { id: userId },
    data: { image: `data:${type};base64,${bytes.toString("base64")}` },
    select: { id: true },
  });

  if (moderation.verdict === "review") {
    await fileAutomaticReport("USER", userId, moderation.reasons, "Foto de perfil");
  }
}

export async function removeAvatar(userId: string): Promise<void> {
  await prisma.user.update({
    where: { id: userId },
    data: { image: null },
    select: { id: true },
  });
}

/** URLs das fotos por id de usuário, sem carregar as imagens do banco. */
export async function getAvatarUrls(
  userIds: string[],
): Promise<Map<string, string>> {
  const users = await prisma.user.findMany({
    where: { id: { in: userIds }, image: { startsWith: "data:image/" } },
    select: { id: true, handle: true, updatedAt: true },
  });

  // a versão muda quando o perfil muda, então o cache nunca mostra foto antiga
  return new Map(
    users.map((user) => [
      user.id,
      `/api/users/${encodeURIComponent(user.handle)}/avatar?v=${user.updatedAt.getTime()}`,
    ]),
  );
}

/** Uma consulta por requisição, mesmo com layout e página pedindo a foto. */
export const getAvatarUrl = cache(
  async (userId: string): Promise<string | null> =>
    (await getAvatarUrls([userId])).get(userId) ?? null,
);

export async function readAvatar(
  handle: string,
): Promise<{ type: string; bytes: Buffer } | null> {
  const user = await prisma.user.findUnique({
    where: { handle },
    select: { image: true },
  });

  const match = user?.image?.match(DATA_URL);
  if (!match) return null;

  return { type: match[1], bytes: Buffer.from(match[2], "base64") };
}
