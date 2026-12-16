import { describe, expect, it } from "vitest";

import {
  engineeringCourses,
  engineeringInstitutions,
  findCourse,
  findInstitution,
  institutionLabel,
  normalizeSearch,
  searchLabels,
} from "./engineering";

const options = engineeringInstitutions.map((item) => ({
  ...item,
  search: normalizeSearch(institutionLabel(item)),
}));

describe("catálogo de engenharia", () => {
  it("não repete identificadores", () => {
    for (const list of [engineeringInstitutions, engineeringCourses]) {
      expect(new Set(list.map((item) => item.slug)).size).toBe(list.length);
    }
  });

  it("cobre os 26 estados e o DF", () => {
    expect(new Set(engineeringInstitutions.map((i) => i.state)).size).toBe(27);
  });

  it("inclui faculdades sem curso de Engenharia", () => {
    expect(searchLabels(options, "medicina campos")[0]?.acronym).toBe("FMC");
    expect(searchLabels(options, "fmc").map((item) => item.name)).toContain(
      "Faculdade de Medicina de Campos",
    );
    expect(engineeringInstitutions.length).toBeGreaterThan(2500);
    expect(findCourse("direito")?.name).toBe("Direito");
  });

  it("reaproveita as faculdades e cursos que já estavam no banco", () => {
    expect(findInstitution("usp")?.name).toBe("Universidade de São Paulo");
    expect(findInstitution("unicamp")?.acronym).toBe("UNICAMP");
    expect(findCourse("engenharia-civil")?.name).toBe("Engenharia Civil");
    expect(findCourse("engenharia-de-computacao")?.name).toBe(
      "Engenharia de Computação",
    );
  });
});

describe("searchLabels", () => {
  it("acha pela sigla, e a sigla exata vem primeiro", () => {
    expect(searchLabels(options, "uerj")[0]?.acronym).toBe("UERJ");
    expect(searchLabels(options, "uff")[0]?.acronym).toBe("UFF");
    expect(searchLabels(options, "usp")[0]?.slug).toBe("usp");
  });

  it("ignora acento, caixa e ordem das palavras", () => {
    const found = searchLabels(options, "CEARA federal");
    expect(found.map((item) => item.acronym)).toContain("UFC");
  });

  it("prefere o nome mais curto no empate", () => {
    const courses = engineeringCourses.map((item) => ({
      ...item,
      search: normalizeSearch(item.name),
    }));
    expect(searchLabels(courses, "engenharia mecanica")[0]?.name).toBe(
      "Engenharia Mecânica",
    );
    expect(searchLabels(courses, "eng civil")[0]?.name).toBe("Engenharia Civil");
    expect(searchLabels(courses, "medicina")[0]?.name).toBe("Medicina");
  });

  it("devolve vazio quando nada combina", () => {
    expect(searchLabels(options, "xyzxyz")).toEqual([]);
  });
});
