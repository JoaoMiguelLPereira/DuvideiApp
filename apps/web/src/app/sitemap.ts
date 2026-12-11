import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

/** Páginas públicas que o Google deve rastrear. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/privacidade`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/termos`, changeFrequency: "monthly", priority: 0.5 },
  ];
}
