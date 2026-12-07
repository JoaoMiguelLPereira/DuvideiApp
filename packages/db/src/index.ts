import { Prisma, PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

type Row = Record<string, unknown>;

const globalForMockDb = globalThis as unknown as {
  __mockPrismaStore?: Map<string, Row[]>;
};

const PRISMA_OPS = new Set([
  "equals",
  "in",
  "notIn",
  "not",
  "gt",
  "gte",
  "lt",
  "lte",
  "contains",
  "startsWith",
  "endsWith",
  "mode",
]);

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    !(value instanceof Date)
  );
}

function matchCondition(actual: unknown, expected: unknown): boolean {
  if (!isPlainObject(expected)) {
    if (expected instanceof Date && actual instanceof Date) {
      return actual.getTime() === expected.getTime();
    }
    return actual === expected;
  }

  const keys = Object.keys(expected);
  if (!keys.some((k) => PRISMA_OPS.has(k))) {
    return false;
  }

  const insensitive = expected.mode === "insensitive";
  const norm = (v: unknown) =>
    insensitive && typeof v === "string" ? v.toLowerCase() : v;

  for (const op of keys) {
    if (op === "mode") continue;
    const target = expected[op];
    if (op === "equals" && norm(actual) !== norm(target)) return false;
    if (op === "not" && norm(actual) === norm(target)) return false;
    if (op === "in" && (!Array.isArray(target) || !target.includes(actual))) {
      return false;
    }
    if (op === "notIn" && Array.isArray(target) && target.includes(actual)) {
      return false;
    }
    if (op === "contains") {
      if (typeof actual !== "string" || typeof target !== "string") return false;
      if (!String(norm(actual)).includes(String(norm(target)))) return false;
    }
    if (op === "startsWith") {
      if (typeof actual !== "string" || typeof target !== "string") return false;
      if (!String(norm(actual)).startsWith(String(norm(target)))) return false;
    }
    if (op === "endsWith") {
      if (typeof actual !== "string" || typeof target !== "string") return false;
      if (!String(norm(actual)).endsWith(String(norm(target)))) return false;
    }
    if (op === "gt" && !((actual as number | Date) > (target as number | Date))) {
      return false;
    }
    if (op === "gte" && !((actual as number | Date) >= (target as number | Date))) {
      return false;
    }
    if (op === "lt" && !((actual as number | Date) < (target as number | Date))) {
      return false;
    }
    if (op === "lte" && !((actual as number | Date) <= (target as number | Date))) {
      return false;
    }
  }
  return true;
}

const RELATION_FILTERS = new Set(["is", "isNot", "some", "none", "every"]);

function lowerFirst(name: string): string {
  return name.charAt(0).toLowerCase() + name.slice(1);
}

/**
 * Linhas ligadas a `row` pela relação `field` do modelo, lidas do schema
 * (dmmf): vale para os dois lados (com a chave aqui ou no outro modelo).
 */
function relatedRows(model: string, field: string, row: Row): { model: string; rows: Row[] } | null {
  const models = Prisma.dmmf.datamodel.models;
  const relation = models
    .find((candidate) => lowerFirst(candidate.name) === model)
    ?.fields.find((candidate) => candidate.name === field && candidate.kind === "object");
  if (!relation) return null;

  const target = lowerFirst(relation.type);
  const targetRows = globalForMockDb.__mockPrismaStore?.get(target) ?? [];
  const from = relation.relationFromFields ?? [];
  if (from.length > 0) {
    const to = relation.relationToFields ?? [];
    return {
      model: target,
      rows: targetRows.filter((other) => from.every((key, i) => other[to[i] ?? "id"] === row[key])),
    };
  }

  // a chave está do outro lado (ex.: FeedPost.sessionId aponta para a sessão)
  const back = models
    .find((candidate) => candidate.name === relation.type)
    ?.fields.find(
      (candidate) =>
        candidate.relationName === relation.relationName &&
        (candidate.relationFromFields?.length ?? 0) > 0,
    );
  if (!back) return null;
  const backFrom = back.relationFromFields ?? [];
  const backTo = back.relationToFields ?? [];
  return {
    model: target,
    rows: targetRows.filter((other) =>
      backFrom.every((key, i) => other[key] === row[backTo[i] ?? "id"]),
    ),
  };
}

/** Filtros de relação: { is: null }, { isNot: null }, { some: {...} }... */
function matchesRelation(model: string, field: string, row: Row, filter: Row): boolean | null {
  const related = relatedRows(model, field, row);
  if (!related) return null;
  const { rows } = related;
  const match = (clause: unknown) =>
    rows.some((other) => matchesWhere(other, clause as Row, related.model));

  for (const [op, clause] of Object.entries(filter)) {
    if (clause === undefined) continue;
    if (op === "is" && !(clause === null ? rows.length === 0 : match(clause))) return false;
    if (op === "isNot" && !(clause === null ? rows.length > 0 : !match(clause))) return false;
    if (op === "some" && !match(clause)) return false;
    if (op === "none" && match(clause)) return false;
    if (
      op === "every" &&
      !rows.every((other) => matchesWhere(other, clause as Row, related.model))
    ) {
      return false;
    }
  }
  return true;
}

function matchesWhere(row: Row, where?: Row, model?: string): boolean {
  if (!where) return true;
  for (const [key, value] of Object.entries(where)) {
    if (value === undefined) continue;
    if (key === "AND") {
      const list = Array.isArray(value) ? value : [value];
      if (!list.every((clause) => matchesWhere(row, clause as Row, model))) return false;
      continue;
    }
    if (key === "OR") {
      const list = Array.isArray(value) ? value : [value];
      if (!list.some((clause) => matchesWhere(row, clause as Row, model))) return false;
      continue;
    }
    if (key === "NOT") {
      const list = Array.isArray(value) ? value : [value];
      if (list.some((clause) => matchesWhere(row, clause as Row, model))) return false;
      continue;
    }

    if (
      isPlainObject(value) &&
      !(key in row) &&
      !Object.keys(value).some((k) => PRISMA_OPS.has(k))
    ) {
      const keys = Object.keys(value);
      if (model && keys.length > 0 && keys.every((k) => RELATION_FILTERS.has(k))) {
        const result = matchesRelation(model, key, row, value);
        if (result === false) return false;
        if (result === true) continue;
      }
      // chave única composta (ex: institutionId_slug, userId_courseSlug_lessonSlug)
      if (!matchesWhere(row, value, model)) return false;
      continue;
    }

    if (!matchCondition(row[key], value)) return false;
  }
  return true;
}

function applyDefaults(model: string, data: Row): Row {
  const now = new Date();
  const row: Row = { ...data };
  if (!("id" in row)) row.id = globalThis.crypto.randomUUID();
  if (!("createdAt" in row)) row.createdAt = now;
  row.updatedAt = now;

  // os @default do schema (ex.: pausedSeconds = 0) e null nos campos opcionais,
  // como o Prisma de verdade devolve; sem isso, contas com eles davam NaN
  const fields = Prisma.dmmf.datamodel.models.find(
    (candidate) => candidate.name.charAt(0).toLowerCase() + candidate.name.slice(1) === model,
  )?.fields;
  for (const field of fields ?? []) {
    if (row[field.name] !== undefined || field.kind === "object") continue;
    const fallback = field.default as unknown;
    if (field.hasDefaultValue && isPlainObject(fallback)) {
      if (fallback.name === "now") row[field.name] = now;
      else if (fallback.name === "cuid" || fallback.name === "uuid") {
        row[field.name] = globalThis.crypto.randomUUID();
      }
    } else if (field.hasDefaultValue) {
      row[field.name] = Array.isArray(fallback) ? [...fallback] : fallback;
    } else if (field.isList) {
      row[field.name] = [];
    } else if (!field.isRequired) {
      row[field.name] = null;
    }
  }

  if (model === "user") {
    if (row.role === undefined) row.role = "USER";
    if (row.sessionEpoch === undefined) row.sessionEpoch = 0;
    if (row.reputation === undefined) row.reputation = 0;
    if (row.timezone === undefined) row.timezone = "America/Sao_Paulo";
    if (row.emailVerified === undefined) row.emailVerified = null;
    if (row.handleChosenAt === undefined) row.handleChosenAt = null;
  }
  return row;
}

function applyUpdate(row: Row, data: Row): Row {
  const next: Row = { ...row, updatedAt: new Date() };
  for (const [key, value] of Object.entries(data)) {
    if (value === undefined) continue;
    if (isPlainObject(value)) {
      if (typeof value.increment === "number") {
        next[key] = (typeof next[key] === "number" ? (next[key] as number) : 0) + value.increment;
        continue;
      }
      if (typeof value.decrement === "number") {
        next[key] = (typeof next[key] === "number" ? (next[key] as number) : 0) - value.decrement;
        continue;
      }
      if ("set" in value) {
        next[key] = value.set;
        continue;
      }
    }
    next[key] = value;
  }
  return next;
}

const RELATION_TARGET: Record<string, { fk: string; model: string }> = {
  author: { fk: "authorId", model: "user" },
  user: { fk: "userId", model: "user" },
  actor: { fk: "actorId", model: "user" },
  subject: { fk: "subjectId", model: "subject" },
  institution: { fk: "institutionId", model: "institution" },
  course: { fk: "courseId", model: "course" },
  session: { fk: "sessionId", model: "studySession" },
  feedPost: { fk: "feedPostId", model: "feedPost" },
};

function projectRow(
  row: Row | null,
  args: { select?: Row; include?: Row } | undefined,
  getRows: (model: string) => Row[],
): Row | null {
  if (!row) return null;
  if (!args?.select && !args?.include) return { ...row };
  const result: Row = args.select ? {} : { ...row };
  const fields = args.select ?? args.include ?? {};

  for (const [key, spec] of Object.entries(fields)) {
    if (!spec) continue;
    if (key in row) {
      result[key] = row[key];
      continue;
    }
    if (key === "_count" && isPlainObject(spec) && isPlainObject(spec.select)) {
      const counts: Row = {};
      for (const countKey of Object.keys(spec.select)) {
        counts[countKey] = 0;
      }
      result._count = counts;
      continue;
    }
    if (key === "enrollment" && "term" in row && "subjectId" in row) {
      // ClassSlot → Enrollment usa chave composta (userId, term, subjectId)
      const target =
        getRows("enrollment").find(
          (item) =>
            item.userId === row.userId && item.term === row.term && item.subjectId === row.subjectId,
        ) ?? null;
      const nestedArgs = isPlainObject(spec)
        ? (spec as { select?: Row; include?: Row })
        : undefined;
      result[key] = projectRow(target, nestedArgs, getRows);
      continue;
    }
    const rel = RELATION_TARGET[key];
    if (rel) {
      const fkValue = row[rel.fk];
      const target =
        typeof fkValue === "string"
          ? getRows(rel.model).find((item) => item.id === fkValue) ?? null
          : null;
      const nestedArgs = isPlainObject(spec)
        ? (spec as { select?: Row; include?: Row })
        : undefined;
      result[key] = projectRow(target, nestedArgs, getRows);
      continue;
    }
    if (isPlainObject(spec) && ("where" in spec || "take" in spec || "orderBy" in spec)) {
      result[key] = [];
      continue;
    }
    result[key] = null;
  }
  return result;
}

function createMockPrisma(): PrismaClient {
  console.warn("[AI Studio] Database not connected — using in-memory mock");
  const store = (globalForMockDb.__mockPrismaStore ??= new Map<string, Row[]>());

  function getRows(model: string): Row[] {
    let rows = store.get(model);
    if (!rows) {
      rows = [];
      store.set(model, rows);
    }
    return rows;
  }

  function modelDelegate(model: string) {
    return {
      findMany: async (args?: {
        where?: Row;
        select?: Row;
        include?: Row;
        orderBy?: Row | Row[];
        take?: number;
        skip?: number;
      }) => {
        let rows = getRows(model).filter((row) => matchesWhere(row, args?.where, model));
        if (args?.orderBy) {
          const orders = Array.isArray(args.orderBy) ? args.orderBy : [args.orderBy];
          rows = [...rows].sort((a, b) => {
            for (const order of orders) {
              const [field, dir] = Object.entries(order)[0] ?? [];
              if (!field) continue;
              const av = a[field] as number | string | Date;
              const bv = b[field] as number | string | Date;
              if (av === bv) continue;
              const cmp = av < bv ? -1 : 1;
              return dir === "desc" ? -cmp : cmp;
            }
            return 0;
          });
        }
        if (typeof args?.skip === "number") rows = rows.slice(args.skip);
        if (typeof args?.take === "number") rows = rows.slice(0, args.take);
        return rows.map((row) => projectRow(row, args, getRows));
      },
      findFirst: async (args?: { where?: Row; select?: Row; include?: Row }) => {
        const match = getRows(model).find((row) => matchesWhere(row, args?.where, model)) ?? null;
        return projectRow(match, args, getRows);
      },
      findUnique: async (args?: { where?: Row; select?: Row; include?: Row }) => {
        const match = getRows(model).find((row) => matchesWhere(row, args?.where, model)) ?? null;
        return projectRow(match, args, getRows);
      },
      create: async (args: { data: Row; select?: Row; include?: Row }) => {
        const row = applyDefaults(model, args.data ?? {});
        getRows(model).push(row);
        return projectRow(row, args, getRows);
      },
      createMany: async (args: { data: Row[] }) => {
        const items = Array.isArray(args?.data) ? args.data : [];
        const rows = getRows(model);
        for (const item of items) rows.push(applyDefaults(model, item));
        return { count: items.length };
      },
      update: async (args: { where: Row; data: Row; select?: Row; include?: Row }) => {
        const rows = getRows(model);
        const idx = rows.findIndex((row) => matchesWhere(row, args.where, model));
        if (idx === -1) {
          throw new Error(`Record not found in ${model}`);
        }
        rows[idx] = applyUpdate(rows[idx], args.data ?? {});
        return projectRow(rows[idx], args, getRows);
      },
      updateMany: async (args: { where?: Row; data: Row }) => {
        const rows = getRows(model);
        let count = 0;
        for (let i = 0; i < rows.length; i += 1) {
          if (matchesWhere(rows[i], args.where, model)) {
            rows[i] = applyUpdate(rows[i], args.data ?? {});
            count += 1;
          }
        }
        return { count };
      },
      upsert: async (args: { where: Row; create: Row; update: Row; select?: Row; include?: Row }) => {
        const rows = getRows(model);
        const idx = rows.findIndex((row) => matchesWhere(row, args.where, model));
        if (idx === -1) {
          const row = applyDefaults(model, args.create ?? {});
          rows.push(row);
          return projectRow(row, args, getRows);
        }
        rows[idx] = applyUpdate(rows[idx], args.update ?? {});
        return projectRow(rows[idx], args, getRows);
      },
      delete: async (args: { where: Row; select?: Row; include?: Row }) => {
        const rows = getRows(model);
        const idx = rows.findIndex((row) => matchesWhere(row, args.where, model));
        if (idx === -1) {
          throw new Error(`Record not found in ${model}`);
        }
        const [removed] = rows.splice(idx, 1);
        return projectRow(removed, args, getRows);
      },
      deleteMany: async (args?: { where?: Row }) => {
        const rows = getRows(model);
        const kept = rows.filter((row) => !matchesWhere(row, args?.where, model));
        const count = rows.length - kept.length;
        store.set(model, kept);
        return { count };
      },
      count: async (args?: { where?: Row }) => {
        return getRows(model).filter((row) => matchesWhere(row, args?.where, model)).length;
      },
      aggregate: async () => ({}),
      groupBy: async () => [],
    };
  }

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
      return modelDelegate(String(prop));
    },
  });

  return clientProxy;
}

function createPrismaClient(): PrismaClient {
  // em produção nunca cai no banco falso: sem DATABASE_URL o Prisma falha na
  // primeira consulta (erro visível) em vez de aceitar cadastros que somem
  const allowMock = process.env.NODE_ENV !== "production";

  if (!process.env.DATABASE_URL && allowMock) {
    return createMockPrisma();
  }
  try {
    return new PrismaClient({
      log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
    });
  } catch (error) {
    if (!allowMock) throw error;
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
