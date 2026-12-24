import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // não anuncia a stack no header
  poweredByHeader: false,
  // pacotes do monorepo são publicados como TypeScript puro
  transpilePackages: ["@respondeaki/core", "@respondeaki/db"],
  // Prisma e bcryptjs precisam rodar no Node, não no bundle do servidor
  serverExternalPackages: ["@prisma/client", "bcryptjs"],
  // libera o servidor de dev quando aberto por um túnel (cloudflared) ou pelo
  // IP da rede local (celular no mesmo Wi-Fi); vale só para `next dev`
  allowedDevOrigins: [
    "*.trycloudflare.com",
    "*.ngrok-free.dev",
    "*.ngrok-free.app",
    "10.*.*.*",
    "172.*.*.*",
    "192.168.*.*",
  ],
  experimental: {
    serverActions: {
      bodySizeLimit: "2mb",
    },
  },
  async headers() {
    // 'unsafe-eval' só no dev (HMR/React Refresh); o build de produção não
    // precisa. 'unsafe-inline' fica pelos scripts inline do Next e do tema —
    // tirá-lo exige nonces (CSP montada no middleware).
    const isDev = process.env.NODE_ENV !== "production";
    // o browser envia o PDF direto ao storage (URL assinada); sem a origem dele
    // aqui, o PUT é bloqueado. Lida no build: S3_ENDPOINT precisa estar definido.
    const storageOrigin = (() => {
      try {
        return new URL(process.env.S3_ENDPOINT ?? "http://localhost:9000").origin;
      } catch {
        return "";
      }
    })();
    const contentSecurityPolicy = [
      "default-src 'self'",
      `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self' data:",
      `connect-src 'self'${storageOrigin ? ` ${storageOrigin}` : ""}`,
      "object-src 'none'",
      // aulas gravadas (premium): vídeos incorporados do YouTube ou do Vimeo
      // 'self': o leitor de PDF da biblioteca é um iframe de /api/documents/:id/file
      "frame-src 'self' https://www.youtube-nocookie.com https://www.youtube.com https://player.vimeo.com",
      "base-uri 'self'",
      // nenhum outro site pode carregar o Fokar num iframe (clickjacking); só o
      // próprio site, que mostra o PDF da biblioteca num iframe
      "frame-ancestors 'self'",
      "form-action 'self' https://accounts.google.com",
    ].join("; ");

    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          // navegadores antigos que não entendem frame-ancestors
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains",
          },
        ],
      },
      {
        // O PDF da biblioteca é aberto pelo leitor embutido do navegador, que
        // conta como plugin: com o `object-src 'none'` da CSP geral, o iframe
        // fica em branco e ninguém consegue ver material nenhum. Esta regra vem
        // depois da geral e substitui só a CSP desta rota (resposta binária, sem
        // script nem estilo próprios).
        source: "/api/documents/:id/file",
        headers: [
          {
            key: "Content-Security-Policy",
            value: "default-src 'none'; object-src 'self'; frame-ancestors 'self'",
          },
        ],
      },
      {
        // o navegador precisa sempre buscar a versão nova do service worker
        source: "/sw.js",
        headers: [
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
          { key: "Content-Type", value: "application/javascript; charset=utf-8" },
        ],
      },
      {
        source: "/aulas/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
        ],
      },
      {
        source: "/flashcards/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
        ],
      },
      {
        source: "/biblioteca/exercicios/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
        ],
      },
    ];
  },
};

export default nextConfig;
