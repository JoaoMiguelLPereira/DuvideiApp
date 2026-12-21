/**
 * Pré-aquece os módulos pesados das aulas e a conexão do Prisma assim que o
 * container sobe em produção (Cloud Run), evitando que o primeiro aluno depois
 * do deploy pague pelo carregamento inicial dos chunks e do engine do banco.
 */
export async function register() {
  if (
    process.env.NEXT_RUNTIME !== "nodejs" ||
    process.env.NODE_ENV !== "production" ||
    process.env.NEXT_PHASE === "phase-production-build"
  ) {
    return;
  }

  // Dispara a conexão com o banco sem bloquear o listen da porta se o banco
  // estiver acordando (ex.: Neon scale-to-zero).
  if (process.env.DATABASE_URL) {
    void import("@respondeaki/db")
      .then(({ prisma }) => prisma.$connect())
      .catch(() => {});
  }

  // Carrega o catálogo de aulas e o KaTeX no require.cache antes do 1º acesso.
  await Promise.allSettled([import("katex"), import("@/content/aulas")]);
}
