import { createHash, randomInt } from "node:crypto";

import { prisma, type Prisma } from "@respondeaki/db";

import { courses } from "@/content/aulas";
import type { Lesson } from "@/content/aulas/types";
import { correctOption, examsOf, type ExamQuestion } from "@/content/provas";
import {
  DUEL_INVITE_MINUTES,
  DUEL_MAX_ROUNDS,
  DUEL_QUESTIONS,
  DUEL_SECONDS,
  type DuelCourse,
  type DuelRecord,
  type DuelView,
} from "@/lib/duels";
import { isBlockedBetween } from "@/server/blocks";
import { insertDuelMessage } from "@/server/messages";
import { sendPushToUser } from "@/server/push";

export class DuelError extends Error {
  constructor(
    message: string,
    readonly status = 400,
  ) {
    super(message);
    this.name = "DuelError";
  }
}

/** Matéria sem pelo menos isso de questões boas não aparece para duelo. */
const MIN_POOL = 10;
/** Folga para a resposta que saiu no último segundo e chegou depois. */
const ANSWER_GRACE_MS = 2_000;

// ---------------------------------------------------------------------------
// Banco de questões
// ---------------------------------------------------------------------------

type PoolQuestion = { key: string; question: ExamQuestion; correct: number };

/**
 * Questões que funcionam no duelo: de múltipla escolha (4 ou 5 alternativas),
 * com gabarito e sem gráfico (o cartão do chat não desenha figuras).
 */
function eligible(question: ExamQuestion): number | null {
  if (!question.options) return null;
  if (question.options.length < 4 || question.options.length > 5) return null;
  if (question.statementPlot || question.plot || question.figures?.length) return null;
  return correctOption(question);
}

const pools = new Map<string, PoolQuestion[]>();

/** Resposta longa demais não cabe como alternativa no cartão do chat. */
const MAX_OPTION_LENGTH = 90;
/** Enunciado que depende de algo de fora ("o bastão do exemplo") não funciona sozinho. */
const NEEDS_CONTEXT = /\b(do exemplo|no exemplo|anterior|acima|da figura|do gráfico)\b|^\s*(mesm[ao]s?|agora|ainda|no mesmo|na mesma)\b/i;
/** Enunciado que pede uma prova não tem alternativa curta. */
const ASKS_PROOF = /^\s*(mostre|prove|demonstre|deduza|justifique|explique)\b/i;

/** Número de 0 a 1 que só depende do texto: as alternativas ficam iguais em todo servidor. */
function seeded(text: string): number {
  return createHash("sha256").update(text).digest().readUInt32BE(0) / 2 ** 32;
}

/** "só fórmula" ou "tem texto": misturar os dois entrega a resposta. */
function shapeOf(answer: string): "math" | "text" {
  const outside = answer.replace(/\$[^$]*\$/g, "").replace(/[\s.,;()≈=]/g, "");
  return outside.length <= 3 ? "math" : "text";
}

function normalize(answer: string): string {
  return answer.replace(/\s+/g, " ").trim().toLowerCase();
}

/**
 * Exercícios das aulas viram questões de múltipla escolha: a resposta certa
 * junto com as respostas de outros 3 exercícios da mesma aula, de preferência
 * do mesmo nível. A ordem das alternativas sai de um hash da chave, então é a
 * mesma em toda consulta.
 */
const lessonCache = new WeakMap<Lesson, PoolQuestion[]>();

function lessonQuestions(lesson: Lesson): PoolQuestion[] {
  // a mesma aula aparece em várias faculdades: calcula uma vez só
  const cached = lessonCache.get(lesson);
  if (cached) return cached;

  const all = lesson.exercises.flatMap((level, levelIndex) =>
    level.map((exercise, index) => ({ exercise, level: levelIndex, key: `aula:${lesson.slug}:${levelIndex}:${index}` })),
  );
  const usable = all
    .filter(
      ({ exercise }) =>
        exercise.answer.length > 0 &&
        exercise.answer.length <= MAX_OPTION_LENGTH &&
        !NEEDS_CONTEXT.test(exercise.statement) &&
        !ASKS_PROOF.test(exercise.statement),
    )
    // formato e texto normalizado de cada resposta, calculados uma vez
    .map((item) => ({
      ...item,
      shape: shapeOf(item.exercise.answer),
      normalized: normalize(item.exercise.answer),
    }));
  const out: PoolQuestion[] = [];
  for (const item of usable) {
    const seen = new Set([item.normalized]);
    const distractors: string[] = [];
    // alternativa errada boa parece a certa: mesmo formato, tamanho parecido,
    // mesmo nível. A nota de cada candidata é calculada uma vez (antes saía
    // dentro da ordenação, com um hash a cada comparação); a ordem é a mesma.
    const candidates = usable
      .filter((other) => other !== item)
      .map((other) => ({
        other,
        score:
          (other.shape === item.shape ? 0 : 1000) +
          Math.abs(other.exercise.answer.length - item.exercise.answer.length) +
          (other.level === item.level ? 0 : 15) +
          seeded(item.key + other.key) * 20,
      }))
      .sort((a, b) => a.score - b.score);
    for (const { other } of candidates) {
      if (seen.has(other.normalized)) continue;
      seen.add(other.normalized);
      distractors.push(other.exercise.answer);
      if (distractors.length === 3) break;
    }
    if (distractors.length < 3) continue;
    const options = [item.exercise.answer, ...distractors]
      .map((text, i) => ({ text, i, order: seeded(`${item.key}#${i}`) }))
      .sort((a, b) => a.order - b.order);
    const correct = options.findIndex((option) => option.i === 0);
    out.push({
      key: item.key,
      correct,
      question: {
        statement: item.exercise.statement,
        options: options.map((option) => option.text),
        hint: item.exercise.hint,
        steps: item.exercise.steps,
        answer: item.exercise.answer,
      },
    });
  }
  lessonCache.set(lesson, out);
  return out;
}

function poolOf(courseSlug: string): PoolQuestion[] {
  const cached = pools.get(courseSlug);
  if (cached) return cached;
  const pool: PoolQuestion[] = [];
  for (const exam of examsOf(courseSlug)) {
    exam.questions.forEach((question, index) => {
      const correct = eligible(question);
      if (correct !== null) pool.push({ key: `${exam.slug}:${index}`, question, correct });
    });
  }
  // além das provas, os exercícios das aulas da matéria (uma aula repetida conta uma vez)
  const course = courses.find((item) => item.slug === courseSlug);
  const lessonsSeen = new Set<string>();
  for (const lesson of course?.lessons ?? []) {
    if (lessonsSeen.has(lesson.slug)) continue;
    lessonsSeen.add(lesson.slug);
    pool.push(...lessonQuestions(lesson));
  }
  pools.set(courseSlug, pool);
  return pool;
}

function findQuestion(courseSlug: string, key: string): PoolQuestion {
  const found = poolOf(courseSlug).find((item) => item.key === key);
  // uma prova editada depois pode sumir com a questão: sem ela, nada funciona
  if (!found) throw new DuelError("Questão do duelo não encontrada.", 500);
  return found;
}

/**
 * Matérias para duelo, em grupos: as da faculdade de cada um (quando ela tem
 * aulas próprias) e as gerais. Só entra matéria com questões suficientes.
 */
export function listDuelCourses(
  groups: { label: string; institution: string | null }[],
): DuelCourse[] {
  const out: DuelCourse[] = [];
  const taken = new Set<string>();
  for (const group of groups) {
    const list = courses
      .filter(
        (course) =>
          (course.institution ?? null) === group.institution &&
          !taken.has(course.slug),
      )
      .map((course) => ({
        slug: course.slug,
        title: course.title,
        questions: poolOf(course.slug).length,
        group: group.label,
      }))
      .filter((course) => course.questions >= MIN_POOL)
      .sort((a, b) => a.title.localeCompare(b.title, "pt-BR"));
    for (const course of list) taken.add(course.slug);
    out.push(...list);
  }
  return out;
}

function pickQuestion(courseSlug: string, used: string[]): string | null {
  const left = poolOf(courseSlug).filter((item) => !used.includes(item.key));
  if (left.length === 0) return null;
  return left[randomInt(left.length)].key;
}

// ---------------------------------------------------------------------------
// Andamento
// ---------------------------------------------------------------------------

const DUEL_SELECT = {
  id: true,
  challengerId: true,
  opponentId: true,
  courseSlug: true,
  secondsPerQuestion: true,
  status: true,
  challengerScore: true,
  opponentScore: true,
  winnerId: true,
  expiresAt: true,
  rounds: { orderBy: { number: "asc" } },
} satisfies Prisma.DuelSelect;

type DuelRow = Prisma.DuelGetPayload<{ select: typeof DUEL_SELECT }>;

async function loadDuel(duelId: string): Promise<DuelRow | null> {
  return prisma.duel.findUnique({ where: { id: duelId }, select: DUEL_SELECT });
}

/**
 * Fecha o que já deu para fechar: convite vencido, questão que os dois
 * responderam ou cujo tempo acabou. Não há relógio rodando no servidor: quem
 * abre o duelo é que faz ele andar, e uma questão vencida há tempo abre a
 * próxima a partir do fim dela (não de agora), então tudo se acerta na volta.
 */
async function advance(duelId: string): Promise<DuelRow | null> {
  for (let guard = 0; guard < DUEL_MAX_ROUNDS + 2; guard += 1) {
    const duel = await loadDuel(duelId);
    if (!duel) return null;
    const now = new Date();

    if (duel.status === "PENDING") {
      if (duel.expiresAt > now) return duel;
      await prisma.duel.updateMany({
        where: { id: duel.id, status: "PENDING" },
        data: { status: "EXPIRED" },
      });
      continue;
    }
    if (duel.status !== "ACTIVE") return duel;

    const round = duel.rounds.at(-1);
    if (!round || round.closedAt) return duel;
    const bothAnswered = Boolean(round.challengerAnsweredAt && round.opponentAnsweredAt);
    // a folga deixa entrar a resposta dada no último segundo
    if (!bothAnswered && round.deadline.getTime() + ANSWER_GRACE_MS > now.getTime()) return duel;

    await closeRound(duel, round, bothAnswered ? now : round.deadline);
  }
  return loadDuel(duelId);
}

async function closeRound(
  duel: DuelRow,
  round: DuelRow["rounds"][number],
  closedAt: Date,
): Promise<void> {
  const { correct } = findQuestion(duel.courseSlug, round.questionKey);
  const challengerRight =
    round.challengerAnsweredAt !== null && round.challengerAnswer === correct;
  const opponentRight =
    round.opponentAnsweredAt !== null && round.opponentAnswer === correct;
  const challengerScore = duel.challengerScore + (challengerRight ? 1 : 0);
  const opponentScore = duel.opponentScore + (opponentRight ? 1 : 0);

  // quem ganhou, se já dá para dizer; "draw" = empate final
  let result: "challenger" | "opponent" | "draw" | null = null;
  if (round.number === DUEL_QUESTIONS) {
    if (challengerScore !== opponentScore) {
      result = challengerScore > opponentScore ? "challenger" : "opponent";
    }
  } else if (round.number > DUEL_QUESTIONS) {
    // morte súbita: o primeiro que errar sozinho perde
    if (challengerRight !== opponentRight) {
      result = challengerRight ? "challenger" : "opponent";
    }
  }
  const used = duel.rounds.map((item) => item.questionKey);
  const nextKey =
    result === null && round.number < DUEL_MAX_ROUNDS
      ? pickQuestion(duel.courseSlug, used)
      : null;
  // sem limite de rodadas ou sem questão nova, a morte súbita acaba empatada
  if (result === null && round.number >= DUEL_QUESTIONS && nextKey === null) {
    result = "draw";
  }

  await prisma.$transaction(async (tx) => {
    // só fecha quem chegou primeiro: duas abas não contam o ponto duas vezes
    const { count } = await tx.duelRound.updateMany({
      where: { duelId: duel.id, number: round.number, closedAt: null },
      data: { closedAt },
    });
    if (count === 0) return;

    if (result !== null) {
      await tx.duel.update({
        where: { id: duel.id },
        data: {
          challengerScore,
          opponentScore,
          status: "FINISHED",
          finishedAt: closedAt,
          winnerId:
            result === "challenger"
              ? duel.challengerId
              : result === "opponent"
                ? duel.opponentId
                : null,
        },
      });
      return;
    }

    await tx.duel.update({
      where: { id: duel.id },
      data: { challengerScore, opponentScore },
    });
    await tx.duelRound.create({
      data: {
        duelId: duel.id,
        number: round.number + 1,
        // a partida normal sempre tem questão: o banco da matéria passa de MIN_POOL
        questionKey: nextKey ?? used[0],
        startedAt: closedAt,
        deadline: new Date(closedAt.getTime() + duel.secondsPerQuestion * 1000),
      },
    });
  });
}

// ---------------------------------------------------------------------------
// Visão de cada um
// ---------------------------------------------------------------------------

function toView(duel: DuelRow, viewerId: string): DuelView {
  const challenger = duel.challengerId === viewerId;
  const mine = <T>(a: T, b: T) => (challenger ? a : b);
  const course = courses.find((item) => item.slug === duel.courseSlug);

  const open = duel.status === "ACTIVE" ? duel.rounds.find((r) => !r.closedAt) : undefined;
  let round: DuelView["round"] = null;
  if (open) {
    const { question } = findQuestion(duel.courseSlug, open.questionKey);
    const myAt = mine(open.challengerAnsweredAt, open.opponentAnsweredAt);
    round = {
      number: open.number,
      suddenDeath: open.number > DUEL_QUESTIONS,
      statement: question.statement,
      options: question.options ?? [],
      deadline: open.deadline.toISOString(),
      myAnswer: myAt ? mine(open.challengerAnswer, open.opponentAnswer) : null,
      otherAnswered: Boolean(mine(open.opponentAnsweredAt, open.challengerAnsweredAt)),
    };
  }

  const closed = duel.rounds.filter((r) => r.closedAt).at(-1);
  let lastResult: DuelView["lastResult"] = null;
  if (closed) {
    const { correct } = findQuestion(duel.courseSlug, closed.questionKey);
    const answer = (at: Date | null, value: number | null) => (at ? value : null);
    lastResult = {
      number: closed.number,
      correct,
      myAnswer: mine(
        answer(closed.challengerAnsweredAt, closed.challengerAnswer),
        answer(closed.opponentAnsweredAt, closed.opponentAnswer),
      ),
      otherAnswer: mine(
        answer(closed.opponentAnsweredAt, closed.opponentAnswer),
        answer(closed.challengerAnsweredAt, closed.challengerAnswer),
      ),
    };
  }

  return {
    id: duel.id,
    status: duel.status,
    challenger,
    courseTitle: course?.title ?? duel.courseSlug,
    secondsPerQuestion: duel.secondsPerQuestion,
    expiresAt: duel.expiresAt.toISOString(),
    myScore: mine(duel.challengerScore, duel.opponentScore),
    otherScore: mine(duel.opponentScore, duel.challengerScore),
    round,
    lastResult,
    outcome:
      duel.status !== "FINISHED"
        ? null
        : duel.winnerId === null
          ? "draw"
          : duel.winnerId === viewerId
            ? "won"
            : "lost",
    serverNow: new Date().toISOString(),
  };
}

async function participantDuel(viewerId: string, duelId: string): Promise<DuelRow> {
  const duel = await advance(duelId);
  if (!duel || (duel.challengerId !== viewerId && duel.opponentId !== viewerId)) {
    throw new DuelError("Duelo não encontrado.", 404);
  }
  return duel;
}

export async function getDuel(viewerId: string, duelId: string): Promise<DuelView> {
  return toView(await participantDuel(viewerId, duelId), viewerId);
}

// ---------------------------------------------------------------------------
// Ações
// ---------------------------------------------------------------------------

/** Desafia `handle` pelo chat. O convite vira uma mensagem na conversa. */
export async function createDuel(
  challengerId: string,
  handle: string,
  courseSlug: string,
  seconds: number,
) {
  if (!(DUEL_SECONDS as readonly number[]).includes(seconds)) {
    throw new DuelError("Escolha 1, 3 ou 5 minutos por questão.", 422);
  }
  if (
    !courses.some((course) => course.slug === courseSlug) ||
    poolOf(courseSlug).length < MIN_POOL
  ) {
    throw new DuelError("Essa matéria ainda não tem questões para duelo.", 422);
  }
  const opponent = await prisma.user.findUnique({
    where: { handle },
    select: { id: true },
  });
  if (!opponent) throw new DuelError("Pessoa não encontrada.", 404);
  if (opponent.id === challengerId) {
    throw new DuelError("Você não pode desafiar a si mesmo.", 422);
  }

  // convites vencidos da dupla saem do caminho antes de checar
  await prisma.duel.updateMany({
    where: {
      status: "PENDING",
      expiresAt: { lte: new Date() },
      OR: [
        { challengerId, opponentId: opponent.id },
        { challengerId: opponent.id, opponentId: challengerId },
      ],
    },
    data: { status: "EXPIRED" },
  });
  const running = await prisma.duel.findFirst({
    where: {
      status: { in: ["PENDING", "ACTIVE"] },
      OR: [
        { challengerId, opponentId: opponent.id },
        { challengerId: opponent.id, opponentId: challengerId },
      ],
    },
    select: { id: true },
  });
  if (running) {
    throw new DuelError("Vocês já têm um duelo em aberto. Terminem esse primeiro.", 409);
  }
  if (await isBlockedBetween(challengerId, opponent.id)) {
    throw new DuelError("Não é possível desafiar esta conta.", 403);
  }

  const item = await prisma.$transaction(async (tx) => {
    const duel = await tx.duel.create({
      data: {
        challengerId,
        opponentId: opponent.id,
        courseSlug,
        secondsPerQuestion: seconds,
        expiresAt: new Date(Date.now() + DUEL_INVITE_MINUTES * 60 * 1000),
      },
      select: { id: true },
    });
    return insertDuelMessage(tx, challengerId, opponent.id, duel.id);
  });

  void prisma.user
    .findUnique({
      where: { id: challengerId },
      select: { name: true, handle: true },
    })
    .then((challenger) => {
      if (!challenger) return;
      return sendPushToUser(opponent.id, {
        title: "Desafio de duelo!",
        body: `${challenger.name} chamou você para um duelo de questões.`,
        href: `/mensagens/${challenger.handle}`,
      });
    })
    .catch(() => undefined);

  return item;
}

/** Quem foi desafiado aceita (começa a primeira questão) ou recusa. */
export async function respondDuel(
  viewerId: string,
  duelId: string,
  accept: boolean,
): Promise<DuelView> {
  const duel = await participantDuel(viewerId, duelId);
  if (duel.opponentId !== viewerId) {
    throw new DuelError("Só quem foi desafiado pode responder.", 403);
  }
  if (duel.status === "EXPIRED") throw new DuelError("Esse convite já venceu.", 410);
  if (duel.status !== "PENDING") throw new DuelError("Esse convite já foi respondido.", 409);

  const now = new Date();
  await prisma.$transaction(async (tx) => {
    const { count } = await tx.duel.updateMany({
      where: { id: duelId, status: "PENDING", expiresAt: { gt: now } },
      data: accept ? { status: "ACTIVE", startedAt: now } : { status: "DECLINED" },
    });
    if (count === 0) throw new DuelError("Esse convite não está mais aberto.", 409);
    if (!accept) return;

    const key = pickQuestion(duel.courseSlug, []);
    if (!key) throw new DuelError("Essa matéria ficou sem questões.", 500);
    await tx.duelRound.create({
      data: {
        duelId,
        number: 1,
        questionKey: key,
        startedAt: now,
        deadline: new Date(now.getTime() + duel.secondsPerQuestion * 1000),
      },
    });
  });

  return getDuel(viewerId, duelId);
}

/** Quem desafiou desiste do convite antes de ser aceito. */
export async function cancelDuel(viewerId: string, duelId: string): Promise<DuelView> {
  const duel = await participantDuel(viewerId, duelId);
  if (duel.challengerId !== viewerId) {
    throw new DuelError("Só quem desafiou pode cancelar.", 403);
  }
  const { count } = await prisma.duel.updateMany({
    where: { id: duelId, status: "PENDING" },
    data: { status: "CANCELED" },
  });
  if (count === 0) throw new DuelError("Esse convite não está mais aberto.", 409);
  return getDuel(viewerId, duelId);
}

/** Marca a alternativa da questão aberta. Não dá para trocar depois. */
export async function answerDuel(
  viewerId: string,
  duelId: string,
  roundNumber: number,
  option: number,
): Promise<DuelView> {
  const duel = await participantDuel(viewerId, duelId);
  if (duel.status !== "ACTIVE") throw new DuelError("O duelo não está em andamento.", 409);
  const round = duel.rounds.find((item) => item.number === roundNumber && !item.closedAt);
  if (!round) throw new DuelError("Essa questão já fechou.", 409);
  const { question } = findQuestion(duel.courseSlug, round.questionKey);
  if (!Number.isInteger(option) || option < 0 || option >= (question.options?.length ?? 0)) {
    throw new DuelError("Alternativa inválida.", 422);
  }
  if (Date.now() > round.deadline.getTime() + ANSWER_GRACE_MS) {
    throw new DuelError("O tempo dessa questão acabou.", 409);
  }

  const challenger = duel.challengerId === viewerId;
  const now = new Date();
  const { count } = await prisma.duelRound.updateMany({
    where: challenger
      ? { duelId, number: roundNumber, closedAt: null, challengerAnsweredAt: null }
      : { duelId, number: roundNumber, closedAt: null, opponentAnsweredAt: null },
    data: challenger
      ? { challengerAnswer: option, challengerAnsweredAt: now }
      : { opponentAnswer: option, opponentAnsweredAt: now },
  });
  if (count === 0) throw new DuelError("Você já respondeu essa questão.", 409);

  return getDuel(viewerId, duelId);
}

/** Vitórias de cada um nos duelos terminados da dupla. */
export async function getDuelRecord(viewerId: string, handle: string): Promise<DuelRecord> {
  const other = await prisma.user.findUnique({ where: { handle }, select: { id: true } });
  if (!other) throw new DuelError("Pessoa não encontrada.", 404);
  const rows = await prisma.duel.groupBy({
    by: ["winnerId"],
    where: {
      status: "FINISHED",
      OR: [
        { challengerId: viewerId, opponentId: other.id },
        { challengerId: other.id, opponentId: viewerId },
      ],
    },
    _count: { _all: true },
  });
  const record: DuelRecord = { me: 0, other: 0, draws: 0 };
  for (const row of rows) {
    if (row.winnerId === viewerId) record.me += row._count._all;
    else if (row.winnerId === other.id) record.other += row._count._all;
    else record.draws += row._count._all;
  }
  return record;
}
