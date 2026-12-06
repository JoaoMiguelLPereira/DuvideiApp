import { z } from "zod";

export const MAX_GROUP_NAME = 60;
export const MAX_GROUP_DESCRIPTION = 300;
export const MAX_GROUP_MESSAGE = 1000;
export const MAX_GROUP_MEMBERS = 50;
/** Grupos de que uma pessoa pode participar ao mesmo tempo. */
export const MAX_GROUPS_PER_USER = 20;

export const createGroupSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Dê um nome com pelo menos 3 letras")
    .max(MAX_GROUP_NAME, "Nome muito longo"),
  description: z
    .string()
    .trim()
    .max(MAX_GROUP_DESCRIPTION, "Descrição muito longa")
    .nullish(),
  subjectId: z.string().min(1).max(64).nullish(),
});
export type CreateGroupInput = z.infer<typeof createGroupSchema>;

export const updateGroupSchema = createGroupSchema.partial();
export type UpdateGroupInput = z.infer<typeof updateGroupSchema>;

export const groupMessageSchema = z.object({
  text: z
    .string()
    .trim()
    .min(1, "Escreva alguma coisa")
    .max(MAX_GROUP_MESSAGE, "Mensagem muito longa"),
});

export const inviteCodeSchema = z
  .string()
  .regex(/^[A-Za-z0-9]{6,16}$/, "Código inválido");
