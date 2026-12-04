import type { MetadataRoute } from "next";

import { APP_NAME } from "@/lib/brand";

/** Torna o site instalável (tela inicial do celular e app no computador). */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: APP_NAME,
    short_name: APP_NAME,
    description:
      "Biblioteca colaborativa de provas e resumos, cronômetro de estudo e dúvidas com a sua turma.",
    lang: "pt-BR",
    start_url: "/painel",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#f7f5f2",
    theme_color: "#2340ed",
    categories: ["education", "productivity"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      {
        src: "/icons/maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      { name: "Cronômetro", url: "/cronometro" },
      { name: "Biblioteca", url: "/biblioteca" },
      { name: "Feed", url: "/feed" },
    ],
  };
}
