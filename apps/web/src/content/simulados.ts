import type { Course } from "@/content/aulas";
import { LEVELS, type LessonExercise } from "@/content/aulas/types";

/**
 * Simulados montados a partir dos exercícios das aulas: um no fim de cada
 * bloco e um final com a matéria inteira. A escolha é fixa (sem sorteio), então
 * todo mundo que faz o mesmo Cálculo pega o mesmo simulado, em qualquer
 * faculdade que use essas aulas.
 */

export type SimuladoQuestion = {
  exercise: LessonExercise;
  lesson: string;
  /** posição em LEVELS */
  level: number;
};

export type Simulado = {
  slug: string;
  title: string;
  /** o que cai: o bloco ou "toda a matéria" */
  scope: string;
  minutes: number;
  questions: SimuladoQuestion[];
};

/** tempo sugerido por questão, do aquecimento ao desafio */
const MINUTES_PER_LEVEL = [5, 8, 12, 15];
/** quantas de cada nível no simulado de um bloco */
const BLOCK_MIX = [1, 2, 3, 2];
const FINAL_SIZE = 10;
/** bloco com menos exercícios que isso não ganha simulado próprio */
const MIN_BLOCK_EXERCISES = 6;

/** As áreas que têm simulado. */
const AREAS_WITH_SIMULADO = new Set(["calculo"]);

type Pool = SimuladoQuestion[][];

/** Exercícios de um conjunto de aulas, separados por nível e alternando as aulas. */
function poolOf(lessons: Course["lessons"]): Pool {
  return LEVELS.map((_, level) => {
    const byLesson = lessons.map((lesson) =>
      lesson.exercises[level].map((exercise) => ({ exercise, lesson: lesson.title, level })),
    );
    // uma de cada aula por rodada: o simulado passa por todas as aulas do bloco
    const mixed: SimuladoQuestion[] = [];
    const longest = Math.max(0, ...byLesson.map((group) => group.length));
    for (let round = 0; round < longest; round += 1) {
      for (const group of byLesson) if (group[round]) mixed.push(group[round]);
    }
    return mixed;
  });
}

/** Pega `count` do nível pedido; se faltar, completa com os níveis vizinhos. */
function take(pool: Pool, level: number, count: number, used: Set<LessonExercise>, fromEnd = false) {
  const picked: SimuladoQuestion[] = [];
  // o próprio nível, depois o mais difícil ao lado, depois o mais fácil
  const order = [level, level + 1, level - 1, level + 2, level - 2, level + 3, level - 3].filter(
    (value) => value >= 0 && value < LEVELS.length,
  );
  for (const current of order) {
    const list = fromEnd ? [...pool[current]].reverse() : pool[current];
    for (const item of list) {
      if (picked.length === count) return picked;
      if (used.has(item.exercise)) continue;
      used.add(item.exercise);
      picked.push(item);
    }
  }
  return picked;
}

function minutesOf(questions: SimuladoQuestion[]): number {
  const total = questions.reduce((sum, item) => sum + MINUTES_PER_LEVEL[item.level], 0);
  return Math.max(10, Math.round(total / 10) * 10);
}

const byLevel = (a: SimuladoQuestion, b: SimuladoQuestion) => a.level - b.level;

export function simuladosOf(course: Course): Simulado[] {
  if (!AREAS_WITH_SIMULADO.has(course.area)) return [];

  const blocks = course.modules.filter((module) => module.title);
  const result: Simulado[] = [];

  // um por bloco (só quando a matéria tem blocos com nome)
  blocks.forEach((module) => {
    const pool = poolOf(module.lessons);
    const total = pool.reduce((sum, level) => sum + level.length, 0);
    if (total < MIN_BLOCK_EXERCISES) return;
    const used = new Set<LessonExercise>();
    const questions = BLOCK_MIX.flatMap((count, level) => take(pool, level, count, used)).sort(byLevel);
    const position = course.modules.indexOf(module) + 1;
    result.push({
      slug: `bloco-${position}`,
      title: `Simulado: ${module.title}`,
      scope: module.title,
      minutes: minutesOf(questions),
      questions,
    });
  });

  // final: questões de nível de prova e desafio de todos os blocos, alternando
  // os blocos; pega do fim da lista para repetir pouco os simulados dos blocos
  const pools = course.modules.map((module) => poolOf(module.lessons));
  const used = new Set<LessonExercise>();
  const finalQuestions: SimuladoQuestion[] = [];
  for (let round = 0; finalQuestions.length < FINAL_SIZE && round < FINAL_SIZE; round += 1) {
    for (const pool of pools) {
      if (finalQuestions.length === FINAL_SIZE) break;
      // alterna prova e desafio a cada rodada
      finalQuestions.push(...take(pool, round % 2 === 0 ? 2 : 3, 1, used, true));
    }
  }
  if (finalQuestions.length >= 4) {
    result.push({
      slug: "final",
      title: `Simulado final de ${course.title}`,
      scope: "toda a matéria",
      minutes: minutesOf(finalQuestions),
      questions: finalQuestions.sort(byLevel),
    });
  }

  return result;
}

/** O simulado de um bloco, pelo índice do bloco no curso. */
export function blockSimulado(course: Course, moduleIndex: number): Simulado | undefined {
  return simuladosOf(course).find((item) => item.slug === `bloco-${moduleIndex + 1}`);
}
