import { slugifySubject } from "../schemas/subject";

import { ENGINEERING_COURSE_NAMES, INSTITUTION_ROWS } from "./engineering-data";

/**
 * Catálogo de faculdades e cursos de Engenharia. Importado por
 * "@respondeaki/core/engineering" — fora do index, para não pesar nas outras
 * páginas.
 */
export type CatalogInstitution = {
  slug: string;
  name: string;
  acronym: string;
  state: string;
};

export type CatalogCourse = { slug: string; name: string };

/** Faculdades que já existiam no banco (seed) antes do catálogo. */
const EXISTING_SLUGS: Record<string, string> = { "55": "usp", "54": "unicamp" };

export const engineeringInstitutions: readonly CatalogInstitution[] =
  INSTITUTION_ROWS.map(([code, name, acronym, state]) => ({
    slug: EXISTING_SLUGS[code] ?? `emec-${code}`,
    name,
    acronym,
    state,
  }));

export const engineeringCourses: readonly CatalogCourse[] =
  ENGINEERING_COURSE_NAMES.map((name) => ({ slug: slugifySubject(name), name }));

export function findInstitution(slug: string): CatalogInstitution | undefined {
  return engineeringInstitutions.find((item) => item.slug === slug);
}

export function findCourse(slug: string): CatalogCourse | undefined {
  return engineeringCourses.find((item) => item.slug === slug);
}

export function institutionLabel(item: CatalogInstitution): string {
  const acronym = item.acronym ? ` (${item.acronym})` : "";
  return `${item.name}${acronym} — ${item.state}`;
}

/** Texto sem acento, caixa e pontuação, para comparar buscas. */
export function normalizeSearch(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/**
 * Itens que contêm todas as palavras digitadas. Vêm primeiro os que têm uma
 * palavra igual à busca (a sigla "uff" antes de "uffs") e depois os que
 * começam por ela; no empate, o nome mais curto.
 */
export function searchLabels<T extends { search: string }>(
  items: readonly T[],
  query: string,
): T[] {
  const text = normalizeSearch(query);
  if (!text) return [...items];

  const terms = text.split(" ");
  const rank = (item: T) => {
    if (` ${item.search} `.includes(` ${text} `)) return 0;
    if (item.search.startsWith(text)) return 1;
    return 2;
  };

  return items
    .filter((item) => terms.every((term) => item.search.includes(term)))
    .map((item) => ({ item, rank: rank(item) }))
    .sort(
      (a, b) =>
        a.rank - b.rank || a.item.search.length - b.item.search.length,
    )
    .map(({ item }) => item);
}
