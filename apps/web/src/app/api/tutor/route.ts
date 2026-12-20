import { NextResponse } from "next/server";
import { z } from "zod";

import { resolveCourseByToken, resolveLessonByToken } from "@/lib/content-paths";
import { requireVerifiedUser } from "@/lib/session";
import {
  TUTOR_MAX_HISTORY,
  TUTOR_MAX_QUESTION,
  checkTutorLimit,
  lessonContext,
  streamTutorAnswer,
  tutorEnabled,
} from "@/server/tutor";

export const runtime = "nodejs";

const schema = z.object({
  courseToken: z.string().min(1),
  lessonToken: z.string().min(1),
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().trim().min(1).max(8000),
      }),
    )
    .min(1, "Escreva sua dúvida.")
    .max(40),
});

function error(message: string, status: number, headers?: HeadersInit) {
  return NextResponse.json({ error: message }, { status, headers });
}

/**
 * Pergunta ao tutor da aula. Responde em texto puro, em stream: o cliente vai
 * mostrando a resposta conforme chega.
 */
export async function POST(request: Request) {
  if (!tutorEnabled()) return error("O tutor ainda não está disponível.", 503);

  const auth = await requireVerifiedUser();
  if (!auth.ok) {
    return auth.reason === "unverified"
      ? error("Confirme seu e-mail antes.", 403)
      : error("Não autenticado.", 401);
  }
  const user = auth.user;

  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return error(parsed.error.issues[0]?.message ?? "Dados inválidos.", 422);
  }
  const { courseToken, lessonToken } = parsed.data;

  // só as últimas mensagens, começando por uma do aluno
  const messages = parsed.data.messages.slice(-TUTOR_MAX_HISTORY);
  while (messages[0]?.role === "assistant") messages.shift();
  const last = messages.at(-1);
  if (!last || last.role !== "user") return error("Escreva sua dúvida.", 422);
  if (last.content.length > TUTOR_MAX_QUESTION) {
    return error(`Sua dúvida passou de ${TUTOR_MAX_QUESTION} caracteres. Tente resumir.`, 422);
  }

  const course = resolveCourseByToken(user.id, courseToken);
  const lesson = course ? resolveLessonByToken(user.id, course, lessonToken) : undefined;
  if (!course || !lesson) return error("Aula não encontrada.", 404);

  const limit = await checkTutorLimit(user);
  if (!limit.allowed) {
    const minutes = Math.ceil(limit.retryAfterSeconds / 60);
    return error(
      minutes > 1
        ? `Você chegou ao limite de perguntas por agora. Tente de novo em ${minutes} min.`
        : `Calma! Tente de novo em ${limit.retryAfterSeconds}s.`,
      429,
      { "Retry-After": String(limit.retryAfterSeconds) },
    );
  }

  const upstream = new AbortController();
  request.signal.addEventListener("abort", () => upstream.abort());
  const context = lessonContext(course.title, lesson);

  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        for await (const event of streamTutorAnswer(context, messages, upstream.signal)) {
          if (event.type === "text") {
            controller.enqueue(encoder.encode(event.text));
          } else if (event.finishReason === "content_filter") {
            controller.enqueue(
              encoder.encode("\n\nNão consigo ajudar com isso. Que tal uma dúvida sobre a aula?"),
            );
          } else if (event.finishReason === "length") {
            controller.enqueue(encoder.encode("\n\n(A resposta ficou longa demais e foi cortada.)"));
          } else if (event.finishReason === "insufficient_system_resource") {
            controller.enqueue(
              encoder.encode("\n\nO tutor está sobrecarregado agora. Tente de novo em instantes."),
            );
          }
        }
      } catch (cause) {
        if (!upstream.signal.aborted) {
          console.error("[api/tutor]", cause);
          controller.enqueue(
            encoder.encode("\n\nO tutor teve um problema agora. Tente de novo em instantes."),
          );
        }
      } finally {
        controller.close();
      }
    },
    cancel() {
      upstream.abort();
    },
  });

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Accel-Buffering": "no",
    },
  });
}
