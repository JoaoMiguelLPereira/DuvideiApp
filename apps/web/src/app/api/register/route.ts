import { NextResponse } from "next/server";
import { z } from "zod";

import { registerSchema } from "@respondeaki/core";

import { clientIp, rateLimit } from "@/lib/rate-limit";
import { createUser, EmailAlreadyInUseError } from "@/server/users";

/** Endpoint REST de cadastro — o app mobile vai usar este mesmo contrato. */
export async function POST(request: Request) {
  const limiter = rateLimit(`register:${clientIp(request.headers)}`, {
    limit: 10,
    windowMs: 15 * 60 * 1000,
  });
  if (!limiter.allowed) {
    return NextResponse.json(
      { error: "Muitas tentativas de cadastro. Tente de novo mais tarde." },
      { status: 429, headers: { "Retry-After": String(limiter.retryAfterSeconds) } },
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = registerSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Dados inválidos.",
        details: z.flattenError(parsed.error).fieldErrors,
      },
      { status: 422 },
    );
  }

  try {
    const user = await createUser(parsed.data);

    return NextResponse.json(
      { id: user.id, handle: user.handle, name: user.name },
      { status: 201 },
    );
  } catch (error) {
    if (error instanceof EmailAlreadyInUseError) {
      return NextResponse.json(
        { error: "E-mail já cadastrado." },
        { status: 409 },
      );
    }

    console.error("[api/register]", error);
    return NextResponse.json(
      { error: "Erro interno. Tente novamente." },
      { status: 500 },
    );
  }
}
