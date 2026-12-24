import { LOGO_DOT, LOGO_DOT_COLOR, LOGO_PATH, WORDMARK } from "@/lib/brand";
import { wordmarkFont } from "@/lib/fonts";
import { cn } from "@/lib/utils";

/** Símbolo e nome. `wordmarkClassName` esconde o nome onde falta espaço. */
export function Logo({ wordmarkClassName }: { wordmarkClassName?: string }) {
  return (
    <>
      <span className="relative inline-flex shrink-0">
        <svg
          viewBox="0 0 100 100"
          fill="currentColor"
          className="size-8 shrink-0 text-brand-600 dark:text-brand-500"
          aria-hidden
        >
          <path d={LOGO_PATH} />
          <circle {...LOGO_DOT} fill={LOGO_DOT_COLOR} />
        </svg>
        {/* Gorrinho de Papai Noel no K, visível só nos temas padrão no Natal */}
        <svg
          viewBox="0 0 36 28"
          fill="none"
          aria-hidden
          className="fokar-christmas-only pointer-events-none absolute -top-2.5 -left-1.5 h-5 w-6 -rotate-12 drop-shadow-[0_1px_2px_rgba(15,23,42,0.28)]"
        >
          <path
            d="M4 20 C7 8, 17 3, 27 10 C29 12, 31 15, 32 18 C27 17, 16 16, 4 20 Z"
            fill="#dc2626"
            stroke="#991b1b"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <rect
            x="2.5"
            y="18"
            width="22"
            height="5.5"
            rx="2.75"
            fill="#ffffff"
            stroke="#cbd5e1"
            strokeWidth="1.3"
          />
          <circle
            cx="31.5"
            cy="19"
            r="3.2"
            fill="#ffffff"
            stroke="#cbd5e1"
            strokeWidth="1.2"
          />
        </svg>
      </span>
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
