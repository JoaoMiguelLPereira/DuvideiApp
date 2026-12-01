import { z } from "zod";

export const handleSchema = z
  .string()
  .trim()
  .min(3, "O @usuario precisa ter ao menos 3 caracteres")
  .max(30, "O @usuario pode ter no máximo 30 caracteres")
  .regex(
    /^[a-z0-9](?:[a-z0-9._-]{1,28}[a-z0-9])$/,
    "Use apenas letras minúsculas, números, ponto, hífen ou underline",
  );

export const passwordSchema = z
  .string()
  .min(8, "A senha precisa ter ao menos 8 caracteres")
  .max(72, "A senha pode ter no máximo 72 caracteres")
  .regex(/[A-Za-z]/, "A senha precisa ter ao menos uma letra")
  .regex(/[0-9]/, "A senha precisa ter ao menos um número");

export const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Informe seu nome")
    .max(80, "Nome muito longo"),
  email: z
    .email("Informe um e-mail válido")
    .max(255, "E-mail muito longo")
    .transform((value) => value.trim().toLowerCase()),
  password: passwordSchema,
  handle: handleSchema.optional(),
});

export type RegisterInput = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
  email: z
    .email("Informe um e-mail válido")
    .max(255)
    .transform((value) => value.trim().toLowerCase()),
  password: z.string().min(1, "Informe sua senha").max(72),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const requestPasswordResetSchema = z.object({
  email: z
    .email("Informe um e-mail válido")
    .max(255, "E-mail muito longo")
    .transform((value) => value.trim().toLowerCase()),
});

export type RequestPasswordResetInput = z.infer<
  typeof requestPasswordResetSchema
>;

export const resetPasswordSchema = z.object({
  token: z.string().min(20, "Link inválido"),
  password: passwordSchema,
});

export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
