/**
 * Limitador de taxa em memória (janela fixa), sem dependências externas.
 *
 * Serve para um único processo Node. Se a aplicação passar a rodar em mais de
 * uma instância (ou serverless), troque o `Map` por Redis/Upstash mantendo a
 * mesma chave (`ip:escopo:alvo`) — os pontos de chamada não mudam.
 */

type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();
const MAX_BUCKETS = 10_000;

function now(): number {
  return Date.now();
}

const PROTECTED_PREFIXES = ["login:", "verify-code:", "verify:", "forgot:", "register:"];

function isProtectedBucket(key: string): boolean {
  return PROTECTED_PREFIXES.some((prefix) => key.startsWith(prefix));
}

/** Descarta janelas vencidas para o mapa não crescer sem limite. */
function prune(): void {
  if (buckets.size <= MAX_BUCKETS) return;

  const t = now();
  for (const [key, bucket] of buckets) {
    if (bucket.resetAt <= t) buckets.delete(key);
  }

  // Ainda acima do teto (todas ativas): descarta primeiro chaves não críticas
  // de autenticação para evitar que encher o mapa limpe bloqueios de login.
  if (buckets.size > MAX_BUCKETS) {
    const target = Math.floor(MAX_BUCKETS / 2);
    let removed = 0;
    for (const key of buckets.keys()) {
      if (removed >= target) break;
      if (!isProtectedBucket(key)) {
        buckets.delete(key);
        removed += 1;
      }
    }
    if (buckets.size > MAX_BUCKETS) {
      for (const key of buckets.keys()) {
        if (buckets.size <= target) break;
        buckets.delete(key);
      }
    }
  }
}

export type RateLimitResult = {
  allowed: boolean;
  retryAfterSeconds: number;
};

export function rateLimit(
  key: string,
  { limit, windowMs }: { limit: number; windowMs: number },
): RateLimitResult {
  const t = now();
  const bucket = buckets.get(key);

  if (!bucket || bucket.resetAt <= t) {
    buckets.set(key, { count: 1, resetAt: t + windowMs });
    prune();
    return { allowed: true, retryAfterSeconds: 0 };
  }

  bucket.count += 1;
  if (bucket.count > limit) {
    const retryAfterSeconds = Math.max(1, Math.ceil((bucket.resetAt - t) / 1000));
    return { allowed: false, retryAfterSeconds };
  }

  prune();
  return { allowed: true, retryAfterSeconds: 0 };
}

/**
 * IP do cliente atrás de túnel/proxy.
 *
 * O cliente controla o começo de `x-forwarded-for` (pode mandar o cabeçalho
 * pronto, com qualquer IP); cada proxy só ACRESCENTA o endereço de quem falou
 * com ele no fim. Por isso o valor confiável é o que o nosso proxy mais externo
 * anotou: contando `TRUSTED_PROXY_HOPS` entradas a partir da direita (padrão 1:
 * um proxy/túnel na frente do Next, como Cloudflare ou Vercel).
 *
 * `CLIENT_IP_HEADER` (ex.: `cf-connecting-ip`) tem prioridade, mas só deve ser
 * definido quando TODO o tráfego passa por esse proxy — senão vira forjável.
 */
export function clientIp(
  headers: { get(name: string): string | null },
): string {
  const dedicated = process.env.CLIENT_IP_HEADER?.trim().toLowerCase();
  if (dedicated) {
    const value = headers.get(dedicated)?.trim();
    if (value) return value;
  }

  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const hops = Math.max(1, Number(process.env.TRUSTED_PROXY_HOPS) || 1);
    const entries = forwarded
      .split(",")
      .map((entry) => entry.trim())
      .filter(Boolean);
    const trusted = entries[Math.max(0, entries.length - hops)];
    if (trusted) return trusted;
  }
  return headers.get("x-real-ip")?.trim() || "local";
}
