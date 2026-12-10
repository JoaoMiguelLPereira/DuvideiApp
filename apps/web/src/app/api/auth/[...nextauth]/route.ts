import { NextRequest } from "next/server";

import { handlers } from "@/lib/auth";

/**
 * Com `next dev/start -H 0.0.0.0`, o `request.url` chega como
 * `http://0.0.0.0:3000/...` e o Auth.js monta a partir dele as URLs de retorno
 * do OAuth e das páginas de erro. O Google então recusa o callback (redirect_uri
 * diferente da ida) e o navegador é mandado para 0.0.0.0. Aqui a URL é refeita
 * com o endereço que o navegador usou (Host / X-Forwarded-Host), como no
 * middleware. Se AUTH_URL estiver definida, o next-auth a aplica por cima.
 *
 * Vai um `Request` comum, não `NextRequest`: o NextURL troca 127.0.0.1 por
 * localhost, e aí os cookies do OAuth (gravados em 127.0.0.1) não batem com a
 * URL de retorno. Sem AUTH_URL, o Auth.js só lê `request.url`.
 */
async function withPublicOrigin(request: NextRequest): Promise<NextRequest> {
  // Com AUTH_URL (produção) o next-auth troca a origem sozinho e lê
  // `request.nextUrl`, que um `Request` comum não tem: reescrever aqui quebra
  // todas as rotas de auth com "Cannot destructure property 'href'".
  if (process.env.AUTH_URL) return request;

  const host = (
    request.headers.get("x-forwarded-host") ?? request.headers.get("host")
  )
    ?.split(",")[0]
    ?.trim();
  if (!host) return request;

  const url = new URL(request.url);
  const proto = request.headers
    .get("x-forwarded-proto")
    ?.split(",")[0]
    ?.trim();
  if (proto === "http" || proto === "https") url.protocol = `${proto}:`;
  url.host = host;
  if (!host.includes(":")) url.port = "";

  if (url.href === request.url) return request;
  const hasBody = request.method !== "GET" && request.method !== "HEAD";
  return new Request(url, {
    method: request.method,
    headers: request.headers,
    body: hasBody ? await request.arrayBuffer() : undefined,
  }) as NextRequest;
}

export async function GET(request: NextRequest) {
  return handlers.GET(await withPublicOrigin(request));
}

export async function POST(request: NextRequest) {
  return handlers.POST(await withPublicOrigin(request));
}
