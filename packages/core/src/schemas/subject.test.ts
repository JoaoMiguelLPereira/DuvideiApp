import { describe, expect, it } from "vitest";

import { createSubjectSchema, slugifySubject } from "./subject";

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
