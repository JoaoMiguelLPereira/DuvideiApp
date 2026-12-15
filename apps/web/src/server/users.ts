import { randomBytes } from "node:crypto";

import { hash } from "bcryptjs";

import type { RegisterInput, UpdateProfileInput } from "@respondeaki/core";
import { findCourse, findInstitution } from "@respondeaki/core/engineering";
import { prisma, type Prisma } from "@respondeaki/db";

import { getAccountState } from "@/server/account-state";
import { premiumActive } from "@/server/premium";

export class EmailAlreadyInUseError extends Error {
  constructor() {
    super("E-mail já cadastrado");
    this.name = "EmailAlreadyInUseError";
  }
}

export class HandleTakenError extends Error {
  constructor() {
    super("@ já em uso");
    this.name = "HandleTakenError";
  }
}

/** Trocou o @ há pouco: só pode de novo a partir de `availableAt`. */
export class HandleCooldownError extends Error {
  constructor(readonly availableAt: Date) {
    super("Ainda não dá para trocar o @.");
    this.name = "HandleCooldownError";
  }
}

export class HandleAlreadyChosenError extends Error {
  constructor() {
    super("Seu @ já foi definido.");
    this.name = "HandleAlreadyChosenError";
  }
}

export class ProfileError extends Error {
  constructor(
    message: string,
    readonly status = 400,
  ) {
    super(message);
    this.name = "ProfileError";
  }
}

const BCRYPT_ROUNDS = 12;

function isUniqueConstraintError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: string }).code === "P2002"
  );
}

export function normalizeHandle(value: string): string {
  const normalized = value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, ".")
    .replace(/^[._-]+|[._-]+$/g, "")
    .slice(0, 24);

  return normalized.length >= 3 ? normalized : "estudante";
}

async function uniqueHandle(base: string): Promise<string> {
  const normalized = normalizeHandle(base);

  for (let attempt = 0; attempt < 40; attempt += 1) {
    const candidate =
      attempt === 0 ? normalized : `${normalized.slice(0, 24)}${attempt + 1}`;

    const existing = await prisma.user.findUnique({
      where: { handle: candidate },
      select: { id: true },
    });

    if (!existing) return candidate;
  }

  return `${normalized.slice(0, 18)}${randomBytes(3).toString("hex")}`;
}

export async function createUser(input: RegisterInput) {
  const email = input.email.trim().toLowerCase();

  const existing = await prisma.user.findUnique({
    where: { email },
    select: { id: true },
  });

  if (existing) throw new EmailAlreadyInUseError();

  const handle = await uniqueHandle(input.handle ?? input.name);
  const passwordHash = await hash(input.password, BCRYPT_ROUNDS);

  // Em ambiente preview sem banco nem SMTP, libera o acesso logo após criar a conta
  const skipEmailCheck = !process.env.DATABASE_URL && !process.env.SMTP_HOST;

  try {
    return await prisma.user.create({
      data: {
        name: input.name.trim(),
        email,
        handle,
        // quem se cadastra pelo formulário não passa pelo onboarding do @
        handleChosenAt: new Date(),
        ...(skipEmailCheck ? { emailVerified: new Date() } : {}),
        passwordHash,
      },
      select: {
        id: true,
        name: true,
        email: true,
        handle: true,
        createdAt: true,
      },
    });
  } catch (error) {
    if (isUniqueConstraintError(error)) throw new EmailAlreadyInUseError();
    throw error;
  }
}

/**
 * Login social (Google): o provedor já validou a identidade, então a conta é
 * criada — ou reaproveitada por e-mail — sem senha e com `emailVerified`
 * preenchido, para não cair na tela de confirmação de e-mail.
 */
export async function findOrCreateOAuthUser(input: {
  name: string;
  email: string;
}) {
  const email = input.email.trim().toLowerCase();
  const name = input.name.trim() || email.split("@")[0] || "Estudante";

  const existing = await prisma.user.findUnique({
    where: { email },
    select: {
      id: true,
      name: true,
      handle: true,
      role: true,
      sessionEpoch: true,
      emailVerified: true,
    },
  });

  if (existing) {
    // conta criada antes por senha: o Google provou a posse do e-mail
    if (existing.emailVerified) {
      return {
        id: existing.id,
        name: existing.name,
        handle: existing.handle,
        role: existing.role,
        sessionEpoch: existing.sessionEpoch,
      };
    }

    // e-mail nunca confirmado: quem cadastrou a senha pode não ser o dono do
    // e-mail (cadastro prévio por um atacante). O Google provou a posse agora,
    // então a senha antiga cai e as sessões abertas com ela são derrubadas.
    return prisma.user.update({
      where: { id: existing.id },
      data: {
        emailVerified: new Date(),
        passwordHash: null,
        sessionEpoch: { increment: 1 },
      },
      select: { id: true, name: true, handle: true, role: true, sessionEpoch: true },
    });
  }

  try {
    return await prisma.user.create({
      data: {
        name,
        email,
        handle: await uniqueHandle(name),
        emailVerified: new Date(),
      },
      select: { id: true, name: true, handle: true, role: true, sessionEpoch: true },
    });
  } catch (error) {
    // corrida: outra aba pode ter criado a conta entre o findUnique e o create
    if (isUniqueConstraintError(error)) {
      const user = await prisma.user.findUnique({
        where: { email },
        select: { id: true, name: true, handle: true, role: true, sessionEpoch: true },
      });
      if (user) return user;
    }
    throw error;
  }
}

/**
 * Contas criadas pelo Google nascem com um @ provisório (`handleChosenAt` null)
 * e o layout manda a pessoa para /boas-vindas até ela escolher o definitivo.
 */
export async function hasChosenHandle(userId: string): Promise<boolean> {
  const user = await getAccountState(userId);
  return Boolean(user?.handleChosenAt);
}

/** O onboarding só troca o @ uma única vez (enquanto `handleChosenAt` for null). */
export async function setHandle(userId: string, handle: string) {
  const value = handle.trim().toLowerCase();

  const taken = await prisma.user.findUnique({
    where: { handle: value },
    select: { id: true },
  });
  if (taken && taken.id !== userId) throw new HandleTakenError();

  try {
    const { count } = await prisma.user.updateMany({
      where: { id: userId, handleChosenAt: null },
      data: { handle: value, handleChosenAt: new Date() },
    });
    if (count === 0) throw new HandleAlreadyChosenError();
    return { handle: value };
  } catch (error) {
    // corrida: alguém pode ter pegado o @ entre a checagem e o update
    if (isUniqueConstraintError(error)) throw new HandleTakenError();
    throw error;
  }
}

/** Intervalo entre trocas do @: 3 meses no grátis, 7 dias no premium. */
export const HANDLE_CHANGE_FREE_MONTHS = 3;
export const HANDLE_CHANGE_PREMIUM_DAYS = 7;

/** A partir de quando a pessoa pode trocar o @ de novo; null = já pode. */
export function nextHandleChangeAt(
  lastChange: Date | null,
  premium: boolean,
  now = new Date(),
): Date | null {
  if (!lastChange) return null;
  const next = new Date(lastChange);
  if (premium) next.setDate(next.getDate() + HANDLE_CHANGE_PREMIUM_DAYS);
  else next.setMonth(next.getMonth() + HANDLE_CHANGE_FREE_MONTHS);
  return next > now ? next : null;
}

async function handleChangeState(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { handle: true, handleChangedAt: true, premiumUntil: true, role: true },
  });
  if (!user) return null;
  const premium = user.role === "ADMIN" || premiumActive(user.premiumUntil);
  return {
    user,
    premium,
    availableAt: nextHandleChangeAt(user.handleChangedAt, premium),
  };
}

/** Para a página de editar perfil: o @ atual e quando dá para trocar. */
export async function getHandleChangeInfo(userId: string) {
  const state = await handleChangeState(userId);
  if (!state) return null;
  return {
    handle: state.user.handle,
    premium: state.premium,
    availableAt: state.availableAt?.toISOString() ?? null,
  };
}

/**
 * Troca o @ depois do onboarding, respeitando o intervalo do plano. O update
 * confere `handleChangedAt` de novo, para duas trocas ao mesmo tempo não
 * passarem as duas.
 */
export async function changeHandle(userId: string, handle: string) {
  const value = handle.trim().toLowerCase();
  const state = await handleChangeState(userId);
  if (!state) throw new Error("Conta não encontrada.");
  if (state.user.handle === value) return { handle: value };
  if (state.availableAt) throw new HandleCooldownError(state.availableAt);

  const taken = await prisma.user.findUnique({
    where: { handle: value },
    select: { id: true },
  });
  if (taken && taken.id !== userId) throw new HandleTakenError();

  try {
    const { count } = await prisma.user.updateMany({
      where: { id: userId, handleChangedAt: state.user.handleChangedAt },
      data: { handle: value, handleChangedAt: new Date() },
    });
    if (count === 0) {
      const again = await handleChangeState(userId);
      throw new HandleCooldownError(again?.availableAt ?? new Date());
    }
    return { handle: value };
  } catch (error) {
    if (isUniqueConstraintError(error)) throw new HandleTakenError();
    throw error;
  }
}

/** Tutorial concluído ou pulado: não abre mais sozinho em nenhum aparelho. */
export async function markTourCompleted(userId: string): Promise<void> {
  await prisma.user.updateMany({
    where: { id: userId, tourCompletedAt: null },
    data: { tourCompletedAt: new Date() },
  });
}

/**
 * Checagem ao vivo do onboarding. Não vaza nada além do que o perfil público
 * (/u/[handle]) já mostra.
 */
export async function isHandleAvailable(handle: string): Promise<boolean> {
  const value = handle.trim().toLowerCase();
  if (!value) return false;

  const existing = await prisma.user.findUnique({
    where: { handle: value },
    select: { id: true },
  });
  return !existing;
}

/**
 * Garante no banco a faculdade escolhida no catálogo. As linhas só são criadas
 * quando alguém escolhe, então o banco não carrega o catálogo inteiro.
 */
async function ensureInstitution(slug: string): Promise<string> {
  const item = findInstitution(slug);
  if (!item) throw new ProfileError("Faculdade inválida.", 404);

  const institution = await prisma.institution.upsert({
    where: { slug: item.slug },
    update: {},
    create: { slug: item.slug, name: item.name, state: item.state },
    select: { id: true },
  });
  return institution.id;
}

async function ensureCourse(
  institutionId: string,
  slug: string,
): Promise<string> {
  const item = findCourse(slug);
  if (!item) throw new ProfileError("Curso inválido.", 404);

  const course = await prisma.course.upsert({
    where: { institutionId_slug: { institutionId, slug: item.slug } },
    update: {},
    create: { institutionId, slug: item.slug, name: item.name },
    select: { id: true },
  });
  return course.id;
}

export async function updateProfile(userId: string, input: UpdateProfileInput) {
  const data: Prisma.UserUncheckedUpdateInput = {};

  if (input.bio !== undefined) {
    data.bio = input.bio?.trim() || null;
  }

  if (input.instagram !== undefined) {
    data.instagram = input.instagram;
  }

  // valida o curso antes de criar a faculdade, para não deixar linha solta
  if (input.course && !findCourse(input.course)) {
    throw new ProfileError("Curso inválido.", 404);
  }

  if (input.institution !== undefined) {
    data.institutionId = input.institution
      ? await ensureInstitution(input.institution)
      : null;
    // o curso pertence à faculdade: trocar uma desfaz a outra
    data.courseId = null;
  }

  if (input.course !== undefined) {
    if (input.course) {
      const institutionId =
        data.institutionId ??
        (input.institution === undefined
          ? (
              await prisma.user.findUnique({
                where: { id: userId },
                select: { institutionId: true },
              })
            )?.institutionId
          : null);

      if (typeof institutionId !== "string") {
        throw new ProfileError("Escolha a faculdade antes do curso.", 422);
      }
      data.courseId = await ensureCourse(institutionId, input.course);
    } else {
      data.courseId = null;
    }
  }

  return prisma.user.update({
    where: { id: userId },
    data,
    select: {
      id: true,
      bio: true,
      instagram: true,
      institutionId: true,
      courseId: true,
    },
  });
}

export async function getUserProfileData(userId: string) {
  return prisma.user.findUnique({
    where: { id: userId },
    select: {
      bio: true,
      instagram: true,
      institution: { select: { slug: true, name: true } },
      course: { select: { slug: true, name: true } },
    },
  });
}
