import { LOGO_DOT, LOGO_DOT_COLOR, LOGO_PATH, WORDMARK } from "@/lib/brand";
import { wordmarkFont } from "@/lib/fonts";
import { cn } from "@/lib/utils";

/** Símbolo e nome. `wordmarkClassName` esconde o nome onde falta espaço. */
export function Logo({ wordmarkClassName }: { wordmarkClassName?: string }) {
  return (
    <>
      <svg
        viewBox="0 0 100 100"
        fill="currentColor"
        className="size-8 shrink-0 text-brand-600 dark:text-brand-500"
        aria-hidden
      >
        <path d={LOGO_PATH} />
        <circle {...LOGO_DOT} fill={LOGO_DOT_COLOR} />
      </svg>
      <span
        className={cn(
          wordmarkFont.className,
          "text-2xl leading-none tracking-tight text-ink-900",
          wordmarkClassName,
        )}
      >
        {WORDMARK}
      </span>
    </>
  );
}
