import { prisma } from "@respondeaki/db";

import { HttpError } from "@/lib/api-route";
import {
  resolveCourseByToken,
  resolveExerciseTopicByToken,
  resolveLessonByToken,
} from "@/lib/content-paths";
import { ACCEPTED_ANSWER_POINTS } from "@/lib/ranks";
import { getAccountState } from "@/server/account-state";
import { getAvatarUrls } from "@/server/avatars";

/**
 * Aba de perguntas das aulas e dos temas de exercícios. As perguntas usam os
 * modelos `Post`/`Answer`/`Vote`, presas à página por `Post.contextKey`.
 *
 * Pontos: quem fez a pergunta escolhe a melhor resposta, e quem a escreveu
 * ganha `ACCEPTED_ANSWER_POINTS` (nunca por responder a própria pergunta).
 * `User.points` é sempre 10 × respostas escolhidas que ainda existem: trocar a
 * escolha, desmarcar ou apagar a resposta tira os pontos de volta.
 */

/** Como a página chega na API: os mesmos tokens da URL, nunca o slug. */
export type QuestionPage =
  | { kind: "aula"; curso: string; tema: string }
  | { kind: "exercicios"; tema: string };

type ResolvedPage = { key: string; exercises: number };

export function resolveQuestionPage(userId: string, page: QuestionPage): ResolvedPage {
  if (page.kind === "aula") {
    const course = resolveCourseByToken(userId, page.curso);
    const lesson = course ? resolveLessonByToken(userId, course, page.tema) : undefined;
    if (course && lesson) {
      return {
        key: `aula:${course.slug}/${lesson.slug}`,
        exercises: lesson.exercises.reduce((total, group) => total + group.length, 0),
      };
    }
  } else {
    const topic = resolveExerciseTopicByToken(userId, page.tema);
    if (topic) return { key: `exercicios:${topic.slug}`, exercises: topic.exercises.length };
  }
  throw new HttpError("Página não encontrada.", 404);
}

export type QuestionPerson = {
  name: string;
  handle: string;
  avatar: string | null;
  points: number;
};

export type AnswerItem = {
  id: string;
  body: string;
  createdAt: string;
  author: QuestionPerson;
  votes: number;
  voted: boolean;
  accepted: boolean;
  mine: boolean;
  canDelete: boolean;
};

export type QuestionItem = {
  id: string;
  title: string;
  body: string;
  exerciseRef: number | null;
  createdAt: string;
  author: QuestionPerson;
  mine: boolean;
  canDelete: boolean;
  answers: AnswerItem[];
};

type Viewer = { id: string; moderator: boolean };

const MAX_QUESTIONS = 50;
const author = { select: { id: true, name: true, handle: true, points: true } } as const;

export async function listQuestions(key: string, viewer: Viewer): Promise<QuestionItem[]> {
  const posts = await prisma.post.findMany({
    where: { contextKey: key },
    orderBy: { createdAt: "desc" },
    take: MAX_QUESTIONS,
    select: {
      id: true,
      title: true,
      body: true,
      exerciseRef: true,
      createdAt: true,
      author,
      answers: {
        select: {
          id: true,
          body: true,
          isAccepted: true,
          votesCount: true,
          createdAt: true,
          author,
        },
      },
    },
  });

  const answerIds = posts.flatMap((post) => post.answers.map((answer) => answer.id));
  const people = [
    ...new Set(posts.flatMap((post) => [post.author.id, ...post.answers.map((a) => a.author.id)])),
  ];
  const [votes, avatars] = await Promise.all([
    answerIds.length
      ? prisma.vote.findMany({
          where: { userId: viewer.id, targetType: "ANSWER", targetId: { in: answerIds } },
          select: { targetId: true },
        })
      : [],
    people.length ? getAvatarUrls(people) : new Map<string, string>(),
  ]);
  const voted = new Set(votes.map((vote) => vote.targetId));
  const person = (p: { id: string; name: string; handle: string; points: number }) => ({
    name: p.name,
    handle: p.handle,
    avatar: avatars.get(p.id) ?? null,
    points: p.points,
  });

  return posts.map((post) => {
    const hasAccepted = post.answers.some((answer) => answer.isAccepted);
    return {
      id: post.id,
      title: post.title,
      body: post.body,
      exerciseRef: post.exerciseRef,
      createdAt: post.createdAt.toISOString(),
      author: person(post.author),
      mine: post.author.id === viewer.id,
      // com resposta escolhida, só a moderação apaga: senão apagar a pergunta
      // tiraria os pontos de quem respondeu
      canDelete: viewer.moderator || (post.author.id === viewer.id && !hasAccepted),
      answers: post.answers
        // a escolhida primeiro, depois as mais votadas, depois as mais antigas
        .sort(
          (a, b) =>
            Number(b.isAccepted) - Number(a.isAccepted) ||
            b.votesCount - a.votesCount ||
            a.createdAt.getTime() - b.createdAt.getTime(),
        )
        .map((answer) => ({
          id: answer.id,
          body: answer.body,
          createdAt: answer.createdAt.toISOString(),
          author: person(answer.author),
          votes: answer.votesCount,
          voted: voted.has(answer.id),
          accepted: answer.isAccepted,
          mine: answer.author.id === viewer.id,
          canDelete: viewer.moderator || answer.author.id === viewer.id,
        })),
    };
  });
}

export async function createQuestion(
  userId: string,
  page: ResolvedPage,
  input: { title: string; body: string; exerciseRef: number | null },
) {
  if (input.exerciseRef !== null && input.exerciseRef > page.exercises) {
    throw new HttpError("Esse exercício não existe nesta página.", 422);
  }
  await prisma.post.create({
    data: {
      authorId: userId,
      contextKey: page.key,
      title: input.title,
      body: input.body,
      exerciseRef: input.exerciseRef,
    },
    select: { id: true },
  });
}

/** A pergunta, conferindo que ela é desta página (o id vem do navegador). */
async function questionOnPage(questionId: string, key: string) {
  const post = await prisma.post.findUnique({
    where: { id: questionId },
    select: { id: true, authorId: true, contextKey: true },
  });
  if (!post || post.contextKey !== key) throw new HttpError("Pergunta não encontrada.", 404);
  return post;
}

async function answerOnPage(answerId: string, key: string) {
  const answer = await prisma.answer.findUnique({
    where: { id: answerId },
    select: {
      id: true,
      authorId: true,
      isAccepted: true,
      post: { select: { id: true, authorId: true, contextKey: true } },
    },
  });
  if (!answer || answer.post.contextKey !== key) {
    throw new HttpError("Resposta não encontrada.", 404);
  }
  return answer;
}

export async function createAnswer(userId: string, key: string, questionId: string, body: string) {
  await questionOnPage(questionId, key);
  await prisma.answer.create({
    data: { postId: questionId, authorId: userId, body },
    select: { id: true },
  });
}

/** Pontos de uma resposta escolhida: zero se ela é de quem perguntou. */
const pointsFor = (answer: { authorId: string }, questionAuthorId: string) =>
  answer.authorId === questionAuthorId ? 0 : ACCEPTED_ANSWER_POINTS;

/**
 * Marca a resposta como a melhor (ou desmarca, se já era). Só quem perguntou
 * escolhe; a escolhida anterior perde a marca e os pontos.
 */
export async function toggleAccepted(userId: string, key: string, answerId: string) {
  const answer = await answerOnPage(answerId, key);
  const question = answer.post;
  if (question.authorId !== userId) {
    throw new HttpError("Só quem fez a pergunta escolhe a melhor resposta.", 403);
  }

  await prisma.$transaction(async (tx) => {
    const previous = await tx.answer.findMany({
      where: { postId: question.id, isAccepted: true },
      select: { id: true, authorId: true },
    });
    for (const old of previous) {
      await tx.answer.update({ where: { id: old.id }, data: { isAccepted: false } });
      const points = pointsFor(old, question.authorId);
      if (points) {
        await tx.user.update({
          where: { id: old.authorId },
          data: { points: { decrement: points } },
        });
      }
    }

    const accepting = !previous.some((old) => old.id === answer.id);
    if (accepting) {
      await tx.answer.update({ where: { id: answer.id }, data: { isAccepted: true } });
      const points = pointsFor(answer, question.authorId);
      if (points) {
        await tx.user.update({
          where: { id: answer.authorId },
          data: { points: { increment: points } },
        });
      }
    }
    await tx.post.update({
      where: { id: question.id },
      data: { status: accepting ? "RESOLVED" : "OPEN" },
    });
    // dois cliques simultâneos não podem dar os pontos duas vezes
  }, { isolationLevel: "Serializable" });
}

/** Voto "útil" numa resposta: só ordena a lista, não dá pontos. */
export async function toggleVote(userId: string, key: string, answerId: string) {
  const answer = await answerOnPage(answerId, key);
  if (answer.authorId === userId) {
    throw new HttpError("Você não pode votar na sua própria resposta.", 422);
  }
  const where = {
    userId_targetType_targetId: { userId, targetType: "ANSWER" as const, targetId: answer.id },
  };
  const existing = await prisma.vote.findUnique({ where, select: { userId: true } });

  await prisma.$transaction(
    existing
      ? [
          prisma.vote.delete({ where }),
          prisma.answer.update({ where: { id: answer.id }, data: { votesCount: { decrement: 1 } } }),
        ]
      : [
          prisma.vote.create({
            data: { userId, targetType: "ANSWER", targetId: answer.id, value: 1 },
          }),
          prisma.answer.update({ where: { id: answer.id }, data: { votesCount: { increment: 1 } } }),
        ],
  );
}

export async function deleteAnswer(viewer: Viewer, key: string, answerId: string) {
  const answer = await answerOnPage(answerId, key);
  if (!viewer.moderator && answer.authorId !== viewer.id) {
    throw new HttpError("Você só pode apagar suas respostas.", 403);
  }
  const points = answer.isAccepted ? pointsFor(answer, answer.post.authorId) : 0;
  await prisma.$transaction([
    prisma.vote.deleteMany({ where: { targetType: "ANSWER", targetId: answer.id } }),
    prisma.answer.delete({ where: { id: answer.id } }),
    ...(points
      ? [
          prisma.user.update({
            where: { id: answer.authorId },
            data: { points: { decrement: points } },
          }),
        ]
      : []),
  ]);
}

export async function deleteQuestion(viewer: Viewer, key: string, questionId: string) {
  const question = await questionOnPage(questionId, key);
  const answers = await prisma.answer.findMany({
    where: { postId: question.id },
    select: { id: true, authorId: true, isAccepted: true },
  });
  const accepted = answers.find((answer) => answer.isAccepted);

  if (!viewer.moderator) {
    if (question.authorId !== viewer.id) {
      throw new HttpError("Você só pode apagar suas perguntas.", 403);
    }
    if (accepted) {
      throw new HttpError(
        "Esta pergunta já tem a melhor resposta escolhida e não pode mais ser apagada.",
        409,
      );
    }
  }

  const points = accepted ? pointsFor(accepted, question.authorId) : 0;
  await prisma.$transaction([
    prisma.vote.deleteMany({
      where: { targetType: "ANSWER", targetId: { in: answers.map((answer) => answer.id) } },
    }),
    // as respostas vão junto pelo onDelete: Cascade
    prisma.post.delete({ where: { id: question.id } }),
    ...(points && accepted
      ? [
          prisma.user.update({
            where: { id: accepted.authorId },
            data: { points: { decrement: points } },
          }),
        ]
      : []),
  ]);
}

export async function getUserPoints(userId: string): Promise<number> {
  const user = await getAccountState(userId);
  return user?.points ?? 0;
}

/** Lista inicial já renderizada no servidor, junto com os pontos de quem vê. */
export async function loadQuestionsPanel(
  user: { id: string; role: string },
  page: QuestionPage,
) {
  const resolved = resolveQuestionPage(user.id, page);
  const [questions, viewerPoints] = await Promise.all([
    listQuestions(resolved.key, {
      id: user.id,
      moderator: user.role === "MODERATOR" || user.role === "ADMIN",
    }),
    getUserPoints(user.id),
  ]);
  return {
    page,
    initialQuestions: questions,
    exercises: resolved.exercises,
    // os temas de exercícios chamam cada item de "Questão"
    itemLabel: page.kind === "aula" ? "Exercício" : "Questão",
    viewerPoints,
  };
}
