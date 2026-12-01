import { describe, expect, it } from "vitest";

import { updateProfileSchema } from "./profile";

describe("updateProfileSchema", () => {
  it("aceita bio vazia (null), como o formulário envia", () => {
    expect(
      updateProfileSchema.safeParse({
        bio: null,
        institution: null,
        course: null,
      }).success,
    ).toBe(true);
  });

  it("continua limitando o tamanho da bio", () => {
    expect(updateProfileSchema.safeParse({ bio: "x".repeat(301) }).success).toBe(
      false,
    );
  });

  it("guarda só o usuário do Instagram, venha como vier", () => {
    for (const input of [
      "fulano.silva",
      "@Fulano.Silva",
      "https://www.instagram.com/fulano.silva/",
      "instagram.com/fulano.silva?igsh=abc",
    ]) {
      expect(updateProfileSchema.parse({ instagram: input }).instagram).toBe(
        "fulano.silva",
      );
    }
  });

  it("limpa o Instagram quando vem vazio", () => {
    expect(updateProfileSchema.parse({ instagram: "  " }).instagram).toBeNull();
    expect(updateProfileSchema.parse({ instagram: null }).instagram).toBeNull();
  });

  it("recusa usuário do Instagram inválido", () => {
    expect(updateProfileSchema.safeParse({ instagram: "fu lano" }).success).toBe(
      false,
    );
    expect(
      updateProfileSchema.safeParse({ instagram: "x".repeat(31) }).success,
    ).toBe(false);
  });
});
