import { z } from "zod";

import { prisma } from "@respondeaki/db";

import { apiRoute } from "@/lib/api-route";

const registerSchema = z.object({
  token: z.string().trim().min(16).max(4096),
  platform: z.enum(["ANDROID", "IOS"]),
});

const unregisterSchema = z.object({
  token: z.string().trim().min(16).max(4096),
});

/** Registra ou atualiza o token nativo de push deste aparelho para o usuário logado. */
export async function POST(request: Request) {
  return apiRoute(
    request,
    {
      scope: "push-register",
      schema: registerSchema,
      limit: { limit: 20, windowMs: 10 * 60_000 },
    },
    async (user, body) => {
      await prisma.pushDevice.upsert({
        where: { token: body.token },
        create: {
          userId: user.id,
          platform: body.platform,
          token: body.token,
        },
        update: {
          userId: user.id,
          platform: body.platform,
        },
      });
      return { ok: true };
    },
  );
}

/** Remove o token de push deste aparelho (quando o usuário desativa avisos no app). */
export async function DELETE(request: Request) {
  return apiRoute(
    request,
    {
      scope: "push-unregister",
      schema: unregisterSchema,
      limit: { limit: 20, windowMs: 10 * 60_000 },
    },
    async (user, body) => {
      await prisma.pushDevice.deleteMany({
        where: { userId: user.id, token: body.token },
      });
      return { ok: true };
    },
  );
}
