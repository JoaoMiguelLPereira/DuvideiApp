import { describe, expect, it } from "vitest";

import { updateProfileSchema } from "./profile";

describe("updateProfileSchema", () => {
  it("aceita bio vazia (null), como o formulário envia", () => {
    expect(
      updateProfileSchema.safeParse({
        bio: null,
        institutionId: null,
        courseId: null,
      }).success,
    ).toBe(true);
  });

  it("continua limitando o tamanho da bio", () => {
    expect(updateProfileSchema.safeParse({ bio: "x".repeat(301) }).success).toBe(
      false,
    );
  });
});
