"use client";

import type { ReactNode, SyntheticEvent } from "react";

import { cn } from "@/lib/utils";

function block(event: SyntheticEvent) {
  event.preventDefault();
}

/**
 * Impede selecionar, copiar, recortar, arrastar e abrir o menu do botão
 * direito no conteúdo. Dificulta o Ctrl+C, mas não impede um print.
 */
export function NoCopy({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn("select-none [-webkit-touch-callout:none]", className)}
      onCopy={block}
      onCut={block}
      onContextMenu={block}
      onDragStart={block}
    >
      {children}
    </div>
  );
}
