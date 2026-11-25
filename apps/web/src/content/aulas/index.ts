import { derivadas } from "./derivadas";
import { funcoes } from "./funcoes";
import { integrais } from "./integrais";
import { limites } from "./limites";
import type { Lesson } from "./types";

export type Course = {
  slug: string;
  title: string;
  summary: string;
  lessons: Lesson[];
};

/** Os temas na ordem em que um depende do outro. */
export const courses: Course[] = [
  {
    slug: "calculo-1",
    title: "Cálculo 1",
    summary: "Funções, limites, derivadas e integrais, do zero ao nível de prova.",
    lessons: [funcoes, limites, derivadas, integrais],
  },
];

export function findCourse(slug: string): Course | undefined {
  return courses.find((course) => course.slug === slug);
}

export function countExercises(lesson: Lesson): number {
  return lesson.exercises.reduce((total, group) => total + group.length, 0);
}
