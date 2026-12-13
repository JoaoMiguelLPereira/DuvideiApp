import { z } from "zod";

import { apiRoute, HttpError } from "@/lib/api-route";
import { rateLimit } from "@/lib/rate-limit";
import { isModerator } from "@/lib/session";
import { publishBlockMessage } from "@/server/publish-guard";
import {
  createAnswer,
  createQuestion,
  deleteAnswer,
  deleteQuestion,
  listQuestions,
  resolveQuestionPage,
  toggleAccepted,
  toggleVote,
} from "@/server/questions";

const token = z.string().regex(/^[a-f0-9]{64}$/);
const id = z.string().min(1).max(64);

const page = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("aula"), curso: token, tema: token }),
  z.object({ kind: z.literal("exercicios"), tema: token }),
]);

const schema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("list"), page }),
  z.object({
    action: z.literal("ask"),
    page,
    title: z
      .string()
      .trim()
      .min(5, "Escreva a pergunta com pelo menos 5 letras.")
      .max(150, "Resuma a pergunta em até 150 caracteres."),
    body: z.string().trim().max(4000, "Os detalhes passaram de 4000 caracteres."),
    exerciseRef: z.number().int().min(1).max(500).nullable(),
  }),
  z.object({
    action: z.literal("answer"),
    page,
    questionId: id,
    body: z
      .string()
      .trim()
      .min(2, "Escreva a resposta.")
      .max(4000, "A resposta passou de 4000 caracteres."),
  }),
  z.object({ action: z.literal("accept"), page, answerId: id }),
  z.object({ action: z.literal("vote"), page, answerId: id }),
  z.object({ action: z.literal("delete-question"), page, questionId: id }),
  z.object({ action: z.literal("delete-answer"), page, answerId: id }),
]);

/**
 * Tudo da aba de perguntas numa rota só: cada ação devolve a lista já
 * atualizada, para a tela não precisar de outra ida.
 */
export async function POST(request: Request) {
  return apiRoute(
    request,
    { scope: "questions", schema, limit: { limit: 60, windowMs: 60_000 } },
    async (user, body) => {
      const resolved = resolveQuestionPage(user.id, body.page);
      const viewer = { id: user.id, moderator: isModerator(user) };

      if (body.action === "ask" || body.action === "answer") {
        const blocked = await publishBlockMessage(user.id);
        if (blocked) throw new HttpError(blocked, 403);
        // escrever é mais raro que ler: limite próprio contra enxurrada
        const limit = rateLimit(`questions-write:${user.id}`, { limit: 8, windowMs: 60_000 });
        if (!limit.allowed) {
          throw new HttpError(`Calma! Tente de novo em ${limit.retryAfterSeconds}s.`, 429);
        }
      }

      switch (body.action) {
        case "ask":
          await createQuestion(user.id, resolved, {
            title: body.title,
            body: body.body,
            exerciseRef: body.exerciseRef,
          });
          break;
        case "answer":
          await createAnswer(user.id, resolved.key, body.questionId, body.body);
          break;
        case "accept":
          await toggleAccepted(user.id, resolved.key, body.answerId);
          break;
        case "vote":
          await toggleVote(user.id, resolved.key, body.answerId);
          break;
        case "delete-question":
          await deleteQuestion(viewer, resolved.key, body.questionId);
          break;
        case "delete-answer":
          await deleteAnswer(viewer, resolved.key, body.answerId);
          break;
      }

      return { questions: await listQuestions(resolved.key, viewer) };
    },
  );
}
