import { z } from "zod";

function checkDigit(digits: number[], weights: number[]): number {
  const sum = digits.reduce((total, digit, index) => total + digit * (weights[index] ?? 0), 0);
  const rest = sum % 11;
  return rest < 2 ? 0 : 11 - rest;
}

/** CPF válido pelos dígitos verificadores (aceita com ou sem pontuação). */
export function isValidCpf(value: string): boolean {
  const cpf = value.replace(/\D/g, "");
  if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) return false;
  const digits = [...cpf].map(Number);
  const first = checkDigit(digits.slice(0, 9), [10, 9, 8, 7, 6, 5, 4, 3, 2]);
  const second = checkDigit(digits.slice(0, 10), [11, 10, 9, 8, 7, 6, 5, 4, 3, 2]);
  return first === digits[9] && second === digits[10];
}

/** CNPJ válido pelos dígitos verificadores (aceita com ou sem pontuação). */
export function isValidCnpj(value: string): boolean {
  const cnpj = value.replace(/\D/g, "");
  if (cnpj.length !== 14 || /^(\d)\1{13}$/.test(cnpj)) return false;
  const digits = [...cnpj].map(Number);
  const first = checkDigit(digits.slice(0, 12), [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
  const second = checkDigit(digits.slice(0, 13), [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
  return first === digits[12] && second === digits[13];
}

export const PREMIUM_PLANS = ["MONTHLY", "SEMIANNUAL", "SINGLE", "YEARLY"] as const;
export type PremiumPlanValue = (typeof PREMIUM_PLANS)[number];

/** O Asaas exige CPF ou CNPJ de quem paga. Sai só com os números. */
export const premiumCheckoutSchema = z.object({
  plan: z.enum(PREMIUM_PLANS, { message: "Escolha um plano" }),
  cpfCnpj: z
    .string()
    .trim()
    .transform((value) => value.replace(/\D/g, ""))
    .refine((value) => isValidCpf(value) || isValidCnpj(value), "CPF ou CNPJ inválido"),
});
export type PremiumCheckoutInput = z.infer<typeof premiumCheckoutSchema>;
