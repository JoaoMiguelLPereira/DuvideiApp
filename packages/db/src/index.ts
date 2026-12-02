import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

function createMockPrisma(): PrismaClient {
  console.warn("[AI Studio] Database not connected — using mock");
  const noOpModel = {
    findMany: async () => [],
    findFirst: async () => null,
    findUnique: async () => null,
    create: async (d?: { data?: unknown }) => d?.data ?? {},
    createMany: async () => ({ count: 0 }),
    update: async (d?: { data?: unknown }) => d?.data ?? {},
    updateMany: async () => ({ count: 0 }),
    upsert: async (d?: { create?: unknown }) => d?.create ?? {},
    delete: async () => ({}),
    deleteMany: async () => ({ count: 0 }),
    count: async () => 0,
    aggregate: async () => ({}),
    groupBy: async () => [],
  };

  const clientProxy: PrismaClient = new Proxy({} as PrismaClient, {
    get(_, prop) {
      if (prop === "$transaction") {
        return async (arg: unknown) => {
          if (Array.isArray(arg)) return Promise.all(arg);
          if (typeof arg === "function") return arg(clientProxy);
          return [];
        };
      }
      if (prop === "$connect" || prop === "$disconnect") {
        return async () => undefined;
      }
      if (prop === "$queryRaw" || prop === "$queryRawUnsafe") {
        return async () => [];
      }
      if (prop === "$executeRaw" || prop === "$executeRawUnsafe") {
        return async () => 0;
      }
      if (typeof prop === "symbol" || prop === "then") return undefined;
      return noOpModel;
    },
  });

  return clientProxy;
}

function createPrismaClient(): PrismaClient {
  if (!process.env.DATABASE_URL) {
    return createMockPrisma();
  }
  try {
    return new PrismaClient({
      log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
    });
  } catch {
    return createMockPrisma();
  }
}

/**
 * Client único por processo. Em desenvolvimento o Next recarrega os módulos
 * a cada alteração, então reaproveitamos a instância para não estourar o
 * pool de conexões do Postgres.
 */
export const prisma: PrismaClient =
  globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export * from "@prisma/client";
