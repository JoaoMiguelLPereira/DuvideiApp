import Link from "next/link";

import { buttonClass } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Aviso no lugar de um recurso do premium, com o caminho para assinar. */
export function PremiumLock({
  title,
  children,
  className,
}: {
  title: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-gradient-to-br from-amber-500/15 to-orange-500/10 p-5 text-center ring-1 ring-inset ring-amber-500/30",
        className,
      )}
    >
      <p className="text-2xl" aria-hidden>
        🔒
      </p>
      <p className="mt-1 text-sm font-semibold text-ink-900">{title}</p>
      {children ? (
        <p className="mx-auto mt-1 max-w-md text-sm text-ink-600">{children}</p>
      ) : null}
      <Link href="/premium" className={cn(buttonClass("primary", "sm"), "mt-3")}>
        Conhecer o premium
      </Link>
    </div>
  );
}

/** Selo azul de conta verificada (premium), ao lado do nome. */
export function VerifiedBadge({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      role="img"
      aria-label="Verificado"
      className={cn("inline-block size-5 shrink-0 text-sky-500", className)}
    >
      <title>Verificado</title>
      <path
        fill="currentColor"
        d="M12 1.5l2.6 1.9 3.2-.1 1 3.1 2.6 1.9-1 3.1 1 3.1-2.6 1.9-1 3.1-3.2-.1L12 22.5l-2.6-1.9-3.2.1-1-3.1-2.6-1.9 1-3.1-1-3.1 2.6-1.9 1-3.1 3.2.1z"
      />
      <path
        d="m7.8 12.3 2.8 2.8 5.6-5.8"
        fill="none"
        stroke="white"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
