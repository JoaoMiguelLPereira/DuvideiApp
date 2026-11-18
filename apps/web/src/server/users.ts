import { randomBytes } from "node:crypto";

import { hash } from "bcryptjs";

import type { RegisterInput, UpdateProfileInput } from "@respondeaki/core";
import { prisma, type Prisma } from "@respondeaki/db";

export class EmailAlreadyInUseError extends Error {
  constructor() {
    super("E-mail já cadastrado");
    this.name = "EmailAlreadyInUseError";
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

  try {
    return await prisma.user.create({
      data: {
        name: input.name.trim(),
        email,
        handle,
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

export async function updateProfile(userId: string, input: UpdateProfileInput) {
  const data: Prisma.UserUpdateInput = {};

  if (input.bio !== undefined) {
    data.bio = input.bio.trim() ? input.bio.trim() : null;
  }

  if (input.institutionId !== undefined) {
    if (input.institutionId) {
      const institution = await prisma.institution.findUnique({
        where: { id: input.institutionId },
        select: { id: true },
      });
      if (!institution) throw new ProfileError("Instituição inválida.", 404);
      data.institution = { connect: { id: input.institutionId } };
    } else {
      data.institution = { disconnect: true };
    }
  }

  if (input.courseId !== undefined) {
    if (input.courseId) {
      const course = await prisma.course.findUnique({
        where: { id: input.courseId },
        select: { id: true },
      });
      if (!course) throw new ProfileError("Curso inválido.", 404);
      data.course = { connect: { id: input.courseId } };
    } else {
      data.course = { disconnect: true };
    }
  }

  return prisma.user.update({
    where: { id: userId },
    data,
    select: { id: true, bio: true, institutionId: true, courseId: true },
  });
}

export async function getUserProfileData(userId: string) {
  return prisma.user.findUnique({
    where: { id: userId },
    select: { bio: true, institutionId: true, courseId: true },
  });
}
