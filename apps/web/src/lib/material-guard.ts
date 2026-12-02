import { headers } from "next/headers";

import { clientIp, rateLimit, type RateLimitResult } from "./rate-limit";

/**
 * Limite de taxa na camada Node para páginas de material didático.
 * Aplica orçamento por usuário autenticado e por IP para impedir raspagem
 * automatizada mesmo com rotação de IPs ou múltiplas sessões.
 */
export async function checkMaterialRateLimit(
  userId: string,
  scope = "material",
  options: { limit?: number; windowMs?: number } = {},
): Promise<RateLimitResult> {
  const limit = options.limit ?? 120;
  const windowMs = options.windowMs ?? 60_000;
  const hdrs = await headers();
  const ip = clientIp(hdrs);

  const userHit = rateLimit(`mat:user:${scope}:${userId}`, { limit, windowMs });
  if (!userHit.allowed) return userHit;

  const ipHit = rateLimit(`mat:ip:${scope}:${ip}`, {
    limit: limit * 2,
    windowMs,
  });
  if (!ipHit.allowed) return ipHit;

  return { allowed: true, retryAfterSeconds: 0 };
}
