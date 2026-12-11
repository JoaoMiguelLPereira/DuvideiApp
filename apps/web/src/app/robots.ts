import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

/**
 * Libera o rastreio das páginas públicas (home, privacidade, termos): a
 * verificação de marca do OAuth do Google lê o site pelo rastreador dele.
 * As áreas logadas e a API ficam de fora.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/privacidade", "/termos"],
      disallow: ["/api/", "/aulas/", "/flashcards/", "/biblioteca/exercicios/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
