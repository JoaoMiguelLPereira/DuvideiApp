import { NextResponse, type NextRequest } from "next/server";

import { clientIp, rateLimit } from "@/lib/rate-limit";

/**
 * Checagem otimista apenas para redirecionar cedo: a validação de verdade
 * acontece nos layouts/server components (via auth()).
 */
const SESSION_COOKIES = ["authjs.session-token", "__Secure-authjs.session-token"];

function hasSessionCookie(request: NextRequest): boolean {
  return SESSION_COOKIES.some((name) => request.cookies.has(name));
}

function isMaterialRoute(pathname: string): boolean {
  return (
    pathname === "/aulas" ||
    pathname.startsWith("/aulas/") ||
    pathname === "/flashcards" ||
    pathname.startsWith("/flashcards/") ||
    pathname === "/biblioteca/exercicios" ||
    pathname.startsWith("/biblioteca/exercicios/")
  );
}

/**
 * Leituras de mensagens que as telas abertas repetem sozinhas. Ficam fora do
 * teto por IP (numa Wi-Fi de faculdade muita gente sai pelo mesmo IP e a turma
 * inteira tomaria 429); as próprias rotas limitam por conta.
 */
function isPerUserPolling(method: string, pathname: string): boolean {
  return (
    method === "GET" &&
    (pathname === "/api/messages" || pathname.startsWith("/api/messages/"))
  );
}

/** Apelidos do próprio computador que o navegador trata como sites diferentes. */
const LOOPBACK_ALIASES = new Set(["127.0.0.1", "0.0.0.0", "[::1]"]);

/**
 * Em dev, 127.0.0.1 e 0.0.0.0 viram localhost. O cookie de login vale só para
 * o host em que foi criado: alternar entre eles parecia "deslogar", e o retorno
 * do Google caía no host errado. IPs da rede (celular) não são afetados.
 */
function loopbackRedirect(request: NextRequest): NextResponse | null {
  if (process.env.NODE_ENV !== "development") return null;
  if (request.method !== "GET" && request.method !== "HEAD") return null;

  const host = request.headers.get("host") ?? "";
  const match = /^(\[[^\]]+\]|[^:]+)(?::(\d+))?$/.exec(host);
  if (!match || !LOOPBACK_ALIASES.has(match[1] ?? "")) return null;

  const { pathname, search } = request.nextUrl;
  const port = match[2] ? `:${match[2]}` : "";
  return NextResponse.redirect(`http://localhost${port}${pathname}${search}`, 307);
}

/**
 * Em produção, www.<domínio> vai para o domínio oficial (308 mantém método e
 * corpo). Cookie de login, callback do Google e CORS do storage só valem para
 * NEXT_PUBLIC_APP_URL. Outros hosts (ex.: *.run.app, usado pelo cron) seguem.
 */
function wwwRedirect(request: NextRequest): NextResponse | null {
  const appUrl = configuredOrigin();
  if (!appUrl) return null;

  const host = request.headers.get("host")?.toLowerCase();
  if (host !== `www.${appUrl.host}`) return null;

  const { pathname, search } = request.nextUrl;
  return NextResponse.redirect(`${appUrl.origin}${pathname}${search}`, 308);
}

export function middleware(request: NextRequest) {
  const loopback = loopbackRedirect(request);
  if (loopback) return loopback;

  const www = wwwRedirect(request);
  if (www) return www;

  const { pathname } = request.nextUrl;
  const ip = clientIp(request.headers);

  if (
    pathname.startsWith("/api/") &&
    !pathname.startsWith("/api/auth/") &&
    !pathname.startsWith("/api/cron/") &&
    // o Asaas manda tudo de poucos IPs; a rota exige o token do webhook
    !pathname.startsWith("/api/webhooks/") &&
    !isPerUserPolling(request.method, pathname)
  ) {
    const apiLimit = rateLimit(`edge:api:${ip}`, {
      limit: 100,
      windowMs: 60_000,
    });
    if (!apiLimit.allowed) {
      return NextResponse.json(
        { error: "Muitas solicitações. Aguarde alguns segundos." },
        {
          status: 429,
          headers: {
            "Retry-After": String(apiLimit.retryAfterSeconds),
            "Cache-Control": "no-store",
          },
        },
      );
    }
    return NextResponse.next();
  }

  if (isMaterialRoute(pathname)) {
    const matLimit = rateLimit(`edge:material:${ip}`, {
      limit: 150,
      windowMs: 60_000,
    });
    if (!matLimit.allowed) {
      return new NextResponse(
        "Muitas solicitações em sequência. Aguarde alguns segundos e tente novamente.",
        {
          status: 429,
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Retry-After": String(matLimit.retryAfterSeconds),
            "Cache-Control": "no-store",
            "X-Robots-Tag": "noindex, nofollow, noarchive",
          },
        },
      );
    }
  }

  const isProtected =
    pathname === "/boas-vindas" ||
    pathname === "/painel" ||
    pathname.startsWith("/painel/") ||
    pathname === "/biblioteca" ||
    pathname.startsWith("/biblioteca/") ||
    pathname === "/aulas" ||
    pathname.startsWith("/aulas/") ||
    pathname === "/flashcards" ||
    pathname.startsWith("/flashcards/") ||
    pathname === "/feed" ||
    pathname.startsWith("/feed/") ||
    pathname === "/pessoas" ||
    pathname === "/materias" ||
    pathname === "/cronograma" ||
    pathname === "/grupos" ||
    pathname.startsWith("/grupos/") ||
    pathname === "/avaliar" ||
    pathname === "/tutorial" ||
    pathname === "/enviar" ||
    pathname === "/enviar-prova" ||
    pathname === "/perfil" ||
    pathname.startsWith("/perfil/") ||
    pathname === "/premium" ||
    pathname === "/cronometro" ||
    pathname.startsWith("/cronometro/") ||
    pathname === "/mensagens" ||
    pathname.startsWith("/mensagens/") ||
    pathname === "/admin" ||
    pathname.startsWith("/admin/") ||
    pathname === "/moderacao" ||
    pathname.startsWith("/moderacao/");

  if (!isProtected) return NextResponse.next();
  if (hasSessionCookie(request)) return NextResponse.next();

  const url = request.nextUrl.clone();
  const appUrl = configuredOrigin();
  if (appUrl) {
    // endereço oficial do site: cabeçalho nenhum do pedido escolhe o destino
    url.protocol = appUrl.protocol;
    url.host = appUrl.host;
    // `host` sem porta preserva a porta antiga (a interna do servidor, ex.:
    // 8080 no Cloud Run) e o redirect iria para kfokar.com.br:8080
    url.port = appUrl.port;
  } else {
    // dev (celular na rede, túnel ngrok/cloudflared) ou produção sem
    // NEXT_PUBLIC_APP_URL: atrás de proxy, nextUrl traz o endereço interno,
    // então usa o host que o proxy repassou
    const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
    const proto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
    if (host) url.host = host;
    if (host && !host.includes(":")) url.port = "";
    if (proto === "http" || proto === "https") url.protocol = proto;
  }
  url.pathname = "/entrar";
  url.search = "";
  url.searchParams.set("de", pathname);

  return NextResponse.redirect(url);
}

/**
 * Origem pública do site (NEXT_PUBLIC_APP_URL), só em produção. Com ela, o redirect
 * para o login não depende de `x-forwarded-host`/`host`, que o cliente pode
 * forjar para mandar a pessoa a outro domínio ou envenenar um cache.
 */
function configuredOrigin(): URL | null {
  // no dev o .env aponta para localhost; seguir isso quebraria o acesso pelo
  // celular ou por túnel
  if (process.env.NODE_ENV !== "production") return null;
  const value = process.env.NEXT_PUBLIC_APP_URL;
  if (!value) return null;
  try {
    return new URL(value);
  } catch {
    return null;
  }
}

export const config = {
  // todas as APIs (mesmo com ponto no @handle) e páginas; ficam de fora só
  // arquivos estáticos com extensões conhecidas
  matcher: [
    "/api/:path*",
    "/((?!api/|_next/static|_next/image|favicon\\.ico|.*\\.(?:svg|png|jpg|jpeg|webp|gif|ico|css|js|mjs|map|woff|woff2|ttf|otf|txt|xml|webmanifest)$).*)",
  ],
};
