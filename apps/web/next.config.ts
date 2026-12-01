import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // não anuncia a stack no header
  poweredByHeader: false,
  // pacotes do monorepo são publicados como TypeScript puro
  transpilePackages: ["@respondeaki/core", "@respondeaki/db"],
  // Prisma e bcryptjs precisam rodar no Node, não no bundle do servidor
  serverExternalPackages: ["@prisma/client", "bcryptjs"],
  // libera o servidor de dev quando aberto por um túnel (cloudflared)
  allowedDevOrigins: ["*.trycloudflare.com"],
  experimental: {
    serverActions: {
      bodySizeLimit: "2mb",
    },
  },
  async headers() {
    // 'unsafe-inline'/'unsafe-eval' existem por causa do dev (HMR) e dos scripts
    // inline que o Next injeta; em produção, remova os dois e adicione nonces.
    const contentSecurityPolicy = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self' data:",
      "connect-src 'self'",
      "frame-ancestors 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join("; ");

    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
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
    ];
  },
};

export default nextConfig;
