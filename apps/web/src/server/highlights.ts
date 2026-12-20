import {
  MAX_FEED_PHOTO_BYTES,
  MAX_PROFILE_HIGHLIGHTS,
  type CreateHighlightInput,
  type ProfileHighlightKind,
} from "@respondeaki/core";
import { prisma } from "@respondeaki/db";

import { detectImageType } from "@/lib/images";
import {
  BLOCKED_IMAGE_MESSAGE,
  fileAutomaticReport,
  moderateImage,
} from "@/server/image-moderation";

export class HighlightError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

export type ProfileHighlightItem = {
  id: string;
  kind: ProfileHighlightKind;
  caption: string | null;
  url: string;
  width: number;
  height: number;
};

/** Fotos fixadas, mais novas primeiro, sem carregar as imagens. */
export async function listHighlights(
  handle: string,
): Promise<ProfileHighlightItem[]> {
  const rows = await prisma.profileHighlight.findMany({
    where: { user: { handle } },
    orderBy: { createdAt: "desc" },
    take: MAX_PROFILE_HIGHLIGHTS,
    select: { id: true, kind: true, caption: true, width: true, height: true },
  });
  return rows.map((row) => ({ ...row, url: `/api/highlights/${row.id}` }));
}

export async function createHighlight(
  userId: string,
  input: CreateHighlightInput,
  bytes: Buffer,
): Promise<{ id: string }> {
  if (bytes.byteLength > MAX_FEED_PHOTO_BYTES) {
    throw new HighlightError("A foto é grande demais.", 413);
  }
  const contentType = detectImageType(bytes);
  if (!contentType) {
    throw new HighlightError("Envie uma imagem JPG, PNG ou WebP.", 422);
  }

  const count = await prisma.profileHighlight.count({ where: { userId } });
  if (count >= MAX_PROFILE_HIGHLIGHTS) {
    throw new HighlightError(
      `Você já tem ${MAX_PROFILE_HIGHLIGHTS} fotos fixadas. Tire uma para pôr outra.`,
      409,
    );
  }

  // bloqueada nem é salva; na dúvida salva e manda a conta para a fila
  const moderation = await moderateImage(bytes, contentType);
  if (moderation.verdict === "block") {
    console.warn("[highlights] foto bloqueada:", userId, moderation.reasons.join("; "));
    throw new HighlightError(BLOCKED_IMAGE_MESSAGE, 422);
  }

  const highlight = await prisma.profileHighlight.create({
    data: {
      userId,
      kind: input.kind,
      caption: input.caption || null,
      contentType,
      bytes: new Uint8Array(bytes),
      width: input.photoWidth,
      height: input.photoHeight,
    },
    select: { id: true },
  });

  if (moderation.verdict === "review") {
    await fileAutomaticReport("USER", userId, moderation.reasons, "Foto fixada no perfil");
  }
  return highlight;
}

/** A dona tira as suas; moderadores tiram qualquer uma. */
export async function deleteHighlight(
  id: string,
  user: { id: string; moderator: boolean },
): Promise<void> {
  const { count } = await prisma.profileHighlight.deleteMany({
    where: { id, ...(user.moderator ? {} : { userId: user.id }) },
  });
  if (count === 0) throw new HighlightError("Foto não encontrada.", 404);
}

export async function readHighlight(
  id: string,
): Promise<{ contentType: string; bytes: Uint8Array } | null> {
  return prisma.profileHighlight.findUnique({
    where: { id },
    select: { contentType: true, bytes: true },
  });
}
