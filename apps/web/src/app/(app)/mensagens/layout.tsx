import type { Metadata } from "next";
import type { ReactNode } from "react";

import { MessagesShell } from "./messages-shell";

export const metadata: Metadata = { title: "Mensagens" };

export default function MessagesLayout({ children }: { children: ReactNode }) {
  return <MessagesShell>{children}</MessagesShell>;
}
