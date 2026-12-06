import { describe, expect, it } from "vitest";

import { isValidCnpj, isValidCpf, premiumCheckoutSchema } from "./payment";

describe("isValidCpf", () => {
  it("aceita CPF válido com e sem pontuação", () => {
    expect(isValidCpf("529.982.247-25")).toBe(true);
    expect(isValidCpf("52998224725")).toBe(true);
  });

  it("recusa dígito errado, tamanho errado e números repetidos", () => {
    expect(isValidCpf("529.982.247-26")).toBe(false);
    expect(isValidCpf("5299822472")).toBe(false);
    expect(isValidCpf("111.111.111-11")).toBe(false);
  });
});

describe("isValidCnpj", () => {
  it("aceita CNPJ válido", () => {
    expect(isValidCnpj("11.222.333/0001-81")).toBe(true);
  });

  it("recusa CNPJ inválido", () => {
    expect(isValidCnpj("11.222.333/0001-82")).toBe(false);
    expect(isValidCnpj("00.000.000/0000-00")).toBe(false);
  });
});

describe("premiumCheckoutSchema", () => {
  it("devolve só os números", () => {
    expect(premiumCheckoutSchema.parse({ plan: "YEARLY", cpfCnpj: " 529.982.247-25 " })).toEqual({
      plan: "YEARLY",
      cpfCnpj: "52998224725",
    });
  });

  it("recusa documento inválido", () => {
    expect(premiumCheckoutSchema.safeParse({ plan: "SINGLE", cpfCnpj: "123" }).success).toBe(false);
  });

  it("recusa plano desconhecido", () => {
    expect(
      premiumCheckoutSchema.safeParse({ plan: "WEEKLY", cpfCnpj: "52998224725" }).success,
    ).toBe(false);
  });
});
