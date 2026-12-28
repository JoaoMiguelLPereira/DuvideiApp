import type React from "react";

import { cn } from "@/lib/utils";

export type FocaMood =
  | "feliz"
  | "comemorando"
  | "pensando"
  | "triste"
  | "bravo"
  | "dormindo";

/**
 * A foca do Fokar, mascote do app. As imagens saem do modelo 3D (uma por
 * humor, em public/foca/) e têm fundo transparente.
 */
export function Foca({
  mood,
  size = 96,
  alt = "",
  className,
}: {
  mood: FocaMood;
  size?: number;
  /** vazio = decorativa (o texto ao lado já diz o que importa) */
  alt?: string;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/foca/${mood}.webp`}
      width={size}
      height={size}
      alt={alt}
      aria-hidden={alt ? undefined : true}
      draggable={false}
      loading="lazy"
      decoding="async"
      className={cn("shrink-0 select-none", className)}
    />
  );
}

/** Tela vazia com a foca: a imagem em cima e o recado embaixo. */
export function FocaEmpty({
  mood = "feliz",
  size = 88,
  children,
  className,
}: {
  mood?: FocaMood;
  size?: number;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-2 py-6 text-center text-sm text-ink-500",
        className,
      )}
    >
      <Foca mood={mood} size={size} />
      <div className="max-w-sm space-y-1">{children}</div>
    </div>
  );
}
