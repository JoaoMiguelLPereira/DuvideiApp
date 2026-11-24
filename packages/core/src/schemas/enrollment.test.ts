import { describe, expect, it } from "vitest";

import { addTerms, enrollmentSchema, termOf } from "./enrollment";

describe("termOf", () => {
  it("separa o ano em dois períodos", () => {
    expect(termOf("2026-01-01")).toBe("2026.1");
    expect(termOf("2026-06-30")).toBe("2026.1");
    expect(termOf("2026-07-01")).toBe("2026.2");
    expect(termOf("2026-12-31")).toBe("2026.2");
  });
});

describe("addTerms", () => {
  it("anda para frente e para trás, virando o ano", () => {
    expect(addTerms("2026.1", 1)).toBe("2026.2");
    expect(addTerms("2026.2", 1)).toBe("2027.1");
    expect(addTerms("2026.1", -1)).toBe("2025.2");
    expect(addTerms("2026.2", -3)).toBe("2025.1");
  });
});

describe("enrollmentSchema", () => {
  it.each(["2026.3", "2026", "26.1", ""])("rejeita o período %j", (term) => {
    expect(enrollmentSchema.safeParse({ subjectId: "a", term }).success).toBe(
      false,
    );
  });

  it("aceita matéria e período válidos", () => {
    expect(
      enrollmentSchema.safeParse({ subjectId: "a", term: "2026.2" }).success,
    ).toBe(true);
  });
});
