import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
        ],
      },
    ];
  },
};

export default nextConfig;
