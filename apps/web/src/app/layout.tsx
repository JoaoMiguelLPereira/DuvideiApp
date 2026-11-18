import type { Metadata } from "next";
import type { ReactNode } from "react";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "RespondeAki — material de estudo da sua faculdade",
    template: "%s · RespondeAki",
  },
  description:
    "Biblioteca colaborativa de provas e resumos, cronômetro de estudo e um espaço para tirar dúvidas com a sua turma.",
  applicationName: "RespondeAki",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className="min-h-dvh bg-ink-50 text-ink-900 antialiased">
        {children}
      </body>
    </html>
  );
}
