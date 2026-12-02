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

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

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
    pathname === "/enviar" ||
    pathname === "/perfil" ||
    pathname === "/moderacao" ||
    pathname.startsWith("/moderacao/");

  if (!isProtected) return NextResponse.next();

  // rate limit em /aulas antes do login: também conta quem ainda não entrou
  if (pathname === "/aulas" || pathname.startsWith("/aulas/")) {
    const limiter = rateLimit(`aulas:${clientIp(request.headers)}`, {
      limit: 60,
      windowMs: 60 * 1000,
    });
    if (!limiter.allowed) {
      return NextResponse.json(
        {
          error: `Muitas solicitações. Tente de novo em ${limiter.retryAfterSeconds}s.`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(limiter.retryAfterSeconds) },
        },
      );
    }
  }

  if (hasSessionCookie(request)) return NextResponse.next();

  const url = request.nextUrl.clone();
  // atrás de proxy ou túnel, nextUrl traz o endereço interno do servidor
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  const proto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
  if (host) url.host = host;
  if (host && !host.includes(":")) url.port = "";
  if (proto === "http" || proto === "https") url.protocol = proto;
  url.pathname = "/entrar";
  url.search = "";
  url.searchParams.set("de", pathname);

  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    "/boas-vindas",
    "/painel/:path*",
    "/biblioteca/:path*",
    "/aulas/:path*",
    "/flashcards/:path*",
    "/feed/:path*",
    "/pessoas",
    "/materias",
    "/enviar",
    "/perfil",
    "/moderacao/:path*",
  ],
};
