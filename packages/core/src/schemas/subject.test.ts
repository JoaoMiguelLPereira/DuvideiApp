import { describe, expect, it } from "vitest";

import { createSubjectSchema, slugifySubject, uniqueSubjects } from "./subject";

describe("slugifySubject", () => {
  it("ignora acento, caixa e espaços extras", () => {
    expect(slugifySubject("  Cálculo   I ")).toBe("calculo-i");
    expect(slugifySubject("CALCULO I")).toBe("calculo-i");
  });

  it("não confunde C, C++ e C#", () => {
    const slugs = ["C", "C++", "C#"].map(slugifySubject);
    expect(new Set(slugs).size).toBe(3);
  });
});

describe("uniqueSubjects", () => {
  const list = [
    { id: "1", name: "Física I" },
    { id: "2", name: "Cálculo I" },
    { id: "3", name: "calculo i" },
    { id: "4", name: "Álgebra Linear" },
  ];

  it("junta nomes iguais e ordena ignorando acento", () => {
    expect(uniqueSubjects(list).map((item) => item.id)).toEqual(["4", "2", "1"]);
  });

  it("mantém a matéria selecionada quando há repetidas", () => {
    expect(uniqueSubjects(list, "3").map((item) => item.id)).toEqual([
      "4",
      "3",
      "1",
    ]);
  });
});

describe("createSubjectSchema", () => {
  it("limpa os espaços do nome", () => {
    expect(createSubjectSchema.parse({ name: "  Física   III " }).name).toBe(
      "Física III",
    );
  });

  it.each(["", " ", "a", "123", "!!!", "x".repeat(61)])(
    "rejeita %j",
    (name) => {
      expect(createSubjectSchema.safeParse({ name }).success).toBe(false);
    },
  );
});
