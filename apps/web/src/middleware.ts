import { NextResponse, type NextRequest } from "next/server";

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
    pathname === "/painel" ||
    pathname.startsWith("/painel/") ||
    pathname === "/biblioteca" ||
    pathname.startsWith("/biblioteca/") ||
    pathname === "/feed" ||
    pathname === "/materias" ||
    pathname === "/enviar" ||
    pathname === "/perfil" ||
    pathname === "/moderacao" ||
    pathname.startsWith("/moderacao/");

  if (!isProtected) return NextResponse.next();
  if (hasSessionCookie(request)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = "/entrar";
  url.search = "";
  url.searchParams.set("de", pathname);

  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    "/painel/:path*",
    "/biblioteca/:path*",
    "/feed",
    "/materias",
    "/enviar",
    "/perfil",
    "/moderacao/:path*",
  ],
};
