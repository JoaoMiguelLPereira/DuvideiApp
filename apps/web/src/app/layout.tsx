import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { APP_NAME } from "@/lib/brand";
import { bodyFont, displayFont, monoFont } from "@/lib/fonts";
import { THEME_SCRIPT } from "@/lib/theme";
import { NATIVE_SCRIPT } from "@/lib/native-app";
import { ChristmasDecorations } from "@/components/christmas-decorations";
import { NativeShell } from "@/components/native-shell";
import { ServiceWorkerRegister } from "@/components/service-worker-register";

import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  // cor da barra do navegador e da barra de status do app instalado
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f8ff" },
    { media: "(prefers-color-scheme: dark)", color: "#111216" },
  ],
};

export const metadata: Metadata = {
  // endereço público do site: as prévias de link (WhatsApp, redes) usam ele
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
  title: {
    default: `${APP_NAME} — material de estudo da sua faculdade`,
    template: `%s · ${APP_NAME}`,
  },
  description:
    "Biblioteca colaborativa de provas e resumos, cronômetro de estudo e um espaço para tirar dúvidas com a sua turma.",
  applicationName: APP_NAME,
  openGraph: { siteName: APP_NAME, type: "website", locale: "pt_BR" },
  // abre em tela cheia quando adicionado à tela inicial do iPhone
  appleWebApp: {
    capable: true,
    title: APP_NAME,
    statusBarStyle: "default",
  },
  formatDetection: { telephone: false },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    // o script abaixo põe data-theme e data-mode antes de o React assumir a página
    <html
      lang="pt-BR"
      className={`${bodyFont.variable} ${displayFont.variable} ${monoFont.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: NATIVE_SCRIPT }} />
      </head>
      <body className="min-h-dvh bg-ink-50 text-ink-900 antialiased">
        {children}
        <ChristmasDecorations />
        <ServiceWorkerRegister />
        <NativeShell />
      </body>
    </html>
  );
}
