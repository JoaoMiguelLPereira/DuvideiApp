"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import {
  DEFAULT_LIGHT_THEME,
  defaultTheme,
  isPremiumTheme,
  THEME_MODE_MAP,
  THEME_PREMIUM_KEY,
  THEME_STORAGE_KEY,
  THEMES,
  type ThemeId,
} from "@/lib/theme";
import { cn } from "@/lib/utils";

function readActiveTheme(): ThemeId {
  if (typeof document === "undefined") return DEFAULT_LIGHT_THEME;
  const current = document.documentElement.dataset.theme as ThemeId | undefined;
  return current && current in THEME_MODE_MAP ? current : DEFAULT_LIGHT_THEME;
}

function readPremiumFlag(): boolean {
  try {
    return localStorage.getItem(THEME_PREMIUM_KEY) === "1";
  } catch {
    return false;
  }
}

function applyTheme(next: ThemeId) {
  const root = document.documentElement;
  root.dataset.theme = next;
  root.dataset.mode = THEME_MODE_MAP[next];
  try {
    localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {
    // sem armazenamento, vale só até fechar a página
  }
}

/**
 * Seletor de temas no cabeçalho: alterna entre os temas de `THEMES`,
 * atualizando `data-theme`, `data-mode` e `localStorage` sem piscar a tela.
 *
 * `premium` vem do servidor dentro do app; fora dele (página inicial, perfil
 * público) fica indefinido e vale o que o app deixou guardado no aparelho.
 */
export function ThemeToggle({ premium }: { premium?: boolean } = {}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<ThemeId>(DEFAULT_LIGHT_THEME);
  const [unlocked, setUnlocked] = useState(premium ?? false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hasPremium = premium ?? readPremiumFlag();
    if (premium !== undefined) {
      try {
        if (premium) localStorage.setItem(THEME_PREMIUM_KEY, "1");
        else localStorage.removeItem(THEME_PREMIUM_KEY);
      } catch {
        // sem armazenamento: o servidor continua decidindo a cada página
      }
    }
    setUnlocked(hasPremium);

    let current = readActiveTheme();
    // o premium acabou: volta para um tema grátis
    if (!hasPremium && isPremiumTheme(current)) {
      current = defaultTheme(THEME_MODE_MAP[current]);
      applyTheme(current);
    }
    setActive(current);
  }, [premium]);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  function selectTheme(next: ThemeId) {
    setOpen(false);
    if (!unlocked && isPremiumTheme(next)) {
      router.push("/premium");
      return;
    }
    applyTheme(next);
    setActive(next);
  }

  const current = THEMES.find((item) => item.id === active) ?? THEMES[0];

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={`Alterar tema (atual: ${current.label})`}
        title="Alterar tema"
        className="inline-flex size-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-ink-100/80 text-xs font-medium text-ink-800 ring-1 ring-inset ring-ink-200/80 transition-colors hover:bg-ink-100 hover:text-ink-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 sm:h-9 sm:w-auto sm:px-3"
      >
        <span
          aria-hidden
          className="relative size-3.5 shrink-0 overflow-hidden rounded-full ring-1 ring-black/15"
          style={{
            background: `linear-gradient(135deg, ${current.swatches[1]} 0%, ${current.swatches[2]} 100%)`,
          }}
        />
        <span className="max-sm:hidden">Tema</span>
        <svg
          viewBox="0 0 16 16"
          className={cn(
            "size-3.5 text-ink-500 transition-transform duration-150 max-sm:hidden",
            open && "rotate-180",
          )}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="m4 6 4 4 4-4" />
        </svg>
      </button>

      {open ? (
        <div
          role="menu"
          aria-label="Escolher tema"
          className="absolute right-0 z-40 mt-2 w-64 max-w-[calc(100vw-2rem)] origin-top-right rounded-2xl bg-surface p-1.5 shadow-xl ring-1 ring-ink-200/85"
        >
          <p className="px-2.5 pt-1.5 pb-1 text-[11px] font-semibold tracking-wide text-ink-400">
            Aparência
          </p>
          <div className="max-h-[min(70vh,28rem)] space-y-0.5 overflow-y-auto overscroll-contain">
            {THEMES.map((theme) => {
              const selected = theme.id === active;
              const locked = !unlocked && isPremiumTheme(theme.id);
              return (
                <button
                  key={theme.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={selected}
                  aria-label={locked ? `${theme.label} (premium)` : undefined}
                  onClick={() => selectTheme(theme.id)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition-colors",
                    selected
                      ? "bg-ink-900 text-ink-50"
                      : "text-ink-800 hover:bg-ink-100",
                    locked && "opacity-70",
                  )}
                >
                  <span
                    aria-hidden
                    className="flex size-8 shrink-0 items-center justify-center rounded-lg ring-1 ring-black/10"
                    style={{
                      background: `radial-gradient(circle at 30% 30%, ${theme.swatches[1]}, ${theme.swatches[2]} 70%, ${theme.swatches[0]} 100%)`,
                    }}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-1.5 text-sm font-semibold leading-tight">
                      {theme.label}
                      {locked ? <PremiumTag /> : null}
                    </span>
                    <span
                      className={cn(
                        "block truncate text-xs",
                        selected ? "opacity-80" : "text-ink-500",
                      )}
                    >
                      {theme.description}
                    </span>
                  </span>
                  {selected ? (
                    <svg
                      viewBox="0 0 16 16"
                      className="size-4 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                    >
                      <path d="m3.5 8.5 3 3 6-6.5" />
                    </svg>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function PremiumTag() {
  return (
    <span className="rounded-full bg-amber-500/20 px-1.5 py-px text-[10px] font-semibold uppercase tracking-wide text-amber-600">
      Premium
    </span>
  );
}
