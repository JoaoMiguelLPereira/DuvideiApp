"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import {
  getActiveHoliday,
  HOLIDAY_DISABLED_KEYS,
  HOLIDAY_LABELS,
  type HolidayId,
} from "@/lib/seasonal";
import {
  DEFAULT_LIGHT_THEME,
  defaultTheme,
  isPremiumTheme,
  THEME_MODE_MAP,
  THEME_PREMIUM_KEY,
  THEME_STORAGE_KEY,
  THEMES,
  type ThemeId,
  type ThemeOption,
} from "@/lib/theme";
import { cn } from "@/lib/utils";

type ThemeMode = "light" | "dark";

const LIGHT_THEMES = THEMES.filter((t) => t.mode === "light");
const DARK_THEMES = THEMES.filter((t) => t.mode === "dark");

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

function readHolidayEnabled(holiday: HolidayId | null): boolean {
  if (!holiday) return false;
  try {
    return localStorage.getItem(HOLIDAY_DISABLED_KEYS[holiday]) !== "1";
  } catch {
    return true;
  }
}

function applyHolidayEnabled(holiday: HolidayId | null, enabled: boolean) {
  const root = document.documentElement;
  if (holiday && enabled) {
    root.dataset.holiday = holiday;
  } else {
    delete root.dataset.holiday;
  }
  if (!holiday) return;
  try {
    const key = HOLIDAY_DISABLED_KEYS[holiday];
    if (enabled) localStorage.removeItem(key);
    else localStorage.setItem(key, "1");
  } catch {
    // sem armazenamento, vale só até fechar a página
  }
}

/** Aplica visualmente no DOM sem gravar no localStorage (usado para prévia). */
function previewThemeDom(theme: ThemeId) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.dataset.mode = THEME_MODE_MAP[theme];
}

function applyTheme(next: ThemeId) {
  previewThemeDom(next);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {
    // sem armazenamento, vale só até fechar a página
  }
}

/**
 * Seletor de temas no cabeçalho: alterna entre os temas de `THEMES`
 * separados em abas Claro / Escuro com mini-prévias visuais em grade 2×3.
 *
 * `premium` vem do servidor dentro do app; fora dele (página inicial, perfil
 * público) fica indefinido e vale o que o app deixou guardado no aparelho.
 */
export function ThemeToggle({ premium }: { premium?: boolean } = {}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<ThemeId>(DEFAULT_LIGHT_THEME);
  const [tab, setTab] = useState<ThemeMode>("light");
  const [unlocked, setUnlocked] = useState(premium ?? false);
  const [holidayEnabled, setHolidayEnabled] = useState(true);
  const activeHoliday = getActiveHoliday();
  const containerRef = useRef<HTMLDivElement>(null);
  const mobileSheetRef = useRef<HTMLDivElement>(null);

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
    setTab(THEME_MODE_MAP[current]);
    setHolidayEnabled(readHolidayEnabled(getActiveHoliday()));
  }, [premium]);

  const closeMenu = useCallback(() => {
    previewThemeDom(active);
    setOpen(false);
  }, [active]);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      const target = event.target as Node;
      if (
        containerRef.current?.contains(target) ||
        mobileSheetRef.current?.contains(target)
      ) {
        return;
      }
      closeMenu();
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closeMenu();
    }

    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, closeMenu]);

  function toggleMenu() {
    if (open) {
      closeMenu();
    } else {
      setTab(THEME_MODE_MAP[active]);
      setOpen(true);
    }
  }

  function selectTheme(next: ThemeId) {
    if (!unlocked && isPremiumTheme(next)) {
      closeMenu();
      router.push("/premium");
      return;
    }
    applyTheme(next);
    setActive(next);
    setOpen(false);
  }

  function handleHoverTheme(theme: ThemeOption) {
    if (!unlocked && isPremiumTheme(theme.id)) return;
    previewThemeDom(theme.id);
  }

  function handleLeaveGrid() {
    previewThemeDom(active);
  }

  function toggleHoliday() {
    const next = !holidayEnabled;
    setHolidayEnabled(next);
    applyHolidayEnabled(activeHoliday, next);
  }

  const current = THEMES.find((item) => item.id === active) ?? THEMES[0];
  const visibleThemes = tab === "light" ? LIGHT_THEMES : DARK_THEMES;
  const premiumCount = THEMES.filter((t) => isPremiumTheme(t.id)).length;

  const panelContent = (
    <>
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <p className="text-xs font-semibold tracking-wide text-ink-500">
          Aparência
        </p>
        <span className="text-[11px] font-medium text-ink-400">
          Atual: <strong className="font-semibold text-ink-700">{current.label}</strong>
        </span>
      </div>

      {/* Abas Claro / Escuro */}
      <div
        role="tablist"
        aria-label="Modo de aparência"
        className="mb-3 grid grid-cols-2 gap-1 rounded-xl bg-ink-100 p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === "light"}
          onClick={() => setTab("light")}
          className={cn(
            "inline-flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition-colors",
            tab === "light"
              ? "bg-surface text-ink-900 shadow-xs"
              : "text-ink-500 hover:text-ink-800",
          )}
        >
          <SunIcon />
          Claros
          <span className="text-[10px] font-medium opacity-60">
            {LIGHT_THEMES.length}
          </span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "dark"}
          onClick={() => setTab("dark")}
          className={cn(
            "inline-flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition-colors",
            tab === "dark"
              ? "bg-surface text-ink-900 shadow-xs"
              : "text-ink-500 hover:text-ink-800",
          )}
        >
          <MoonIcon />
          Escuros
          <span className="text-[10px] font-medium opacity-60">
            {DARK_THEMES.length}
          </span>
        </button>
      </div>

      {/* Grade 2x3 de mini-prévias */}
      <div
        className="grid grid-cols-2 gap-2"
        onMouseLeave={handleLeaveGrid}
      >
        {visibleThemes.map((theme) => {
          const selected = theme.id === active;
          const locked = !unlocked && isPremiumTheme(theme.id);
          return (
            <ThemeCard
              key={theme.id}
              theme={theme}
              selected={selected}
              locked={locked}
              onSelect={() => selectTheme(theme.id)}
              onHover={() => handleHoverTheme(theme)}
            />
          );
        })}
      </div>

      {activeHoliday ? (
        <button
          type="button"
          role="switch"
          aria-checked={holidayEnabled}
          onClick={toggleHoliday}
          className="mt-3 flex w-full items-center justify-between gap-2 rounded-xl bg-ink-50/90 px-3 py-2 text-xs font-medium text-ink-800 ring-1 ring-inset ring-ink-200/80 transition-colors hover:bg-ink-100/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
        >
          <span className="flex items-center gap-1.5">
            {activeHoliday === "newyear" ? (
              <SparkleIcon className="size-3.5 shrink-0 text-amber-500" />
            ) : (
              <SnowflakeIcon className="size-3.5 shrink-0 text-brand-600 dark:text-brand-400" />
            )}
            {HOLIDAY_LABELS[activeHoliday]}
          </span>
          <span
            aria-hidden
            className={cn(
              "relative inline-flex h-4.5 w-8 shrink-0 items-center rounded-full transition-colors",
              holidayEnabled ? "bg-brand-600" : "bg-ink-300",
            )}
          >
            <span
              className={cn(
                "inline-block size-3.5 rounded-full bg-white shadow-xs transition-transform",
                holidayEnabled ? "translate-x-4" : "translate-x-0.5",
              )}
            />
          </span>
        </button>
      ) : null}

      {!unlocked ? (
        <Link
          href="/premium"
          onClick={closeMenu}
          className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-amber-500/10 px-3 py-2 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-500/20 transition-colors hover:bg-amber-500/15 dark:text-amber-300"
        >
          <span className="flex items-center gap-1.5">
            <LockIcon className="size-3.5 shrink-0" />
            Desbloquear {premiumCount} temas no Premium
          </span>
          <span aria-hidden>→</span>
        </Link>
      ) : null}
    </>
  );

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={toggleMenu}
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

      {/* Popover no desktop */}
      {open ? (
        <div
          role="menu"
          aria-label="Escolher tema"
          className="fokar-pop absolute right-0 z-40 mt-2 hidden w-[21rem] origin-top-right rounded-2xl bg-surface p-3 shadow-xl ring-1 ring-ink-200/85 sm:block"
        >
          {panelContent}
        </div>
      ) : null}

      {/* Gaveta inferior no celular (portal para não ficar presa ao backdrop-blur do header) */}
      {open && typeof document !== "undefined"
        ? createPortal(
            <div className="sm:hidden">
              <div
                aria-hidden
                onClick={closeMenu}
                className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[1px]"
              />
              <div
                ref={mobileSheetRef}
                role="menu"
                aria-label="Escolher tema"
                className="fokar-pop fixed inset-x-3 bottom-3 z-50 rounded-2xl bg-surface p-3.5 shadow-2xl ring-1 ring-ink-200/85"
              >
                {panelContent}
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}

function ThemeCard({
  theme,
  selected,
  locked,
  onSelect,
  onHover,
}: {
  theme: ThemeOption;
  selected: boolean;
  locked: boolean;
  onSelect: () => void;
  onHover: () => void;
}) {
  const [bg, primary, secondary] = theme.swatches;
  const isLight = theme.mode === "light";

  return (
    <button
      type="button"
      role="menuitemradio"
      aria-checked={selected}
      aria-label={locked ? `${theme.label} (premium)` : theme.label}
      title={theme.description}
      onClick={onSelect}
      onMouseEnter={onHover}
      onFocus={onHover}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-xl p-1.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500",
        selected
          ? "bg-ink-100 ring-2 ring-brand-500"
          : "bg-ink-50/70 ring-1 ring-ink-200/80 hover:bg-ink-100/80 hover:ring-ink-300",
        locked && "opacity-85 hover:opacity-100",
      )}
    >
      {/* Mini-interface nas cores reais do tema */}
      <div
        aria-hidden
        className="relative flex h-12 w-full items-center justify-between gap-2 overflow-hidden rounded-lg px-2.5 ring-1 ring-inset ring-black/10"
        style={{ backgroundColor: bg }}
      >
        {/* Mini cartão + linhas + botão */}
        <div
          className="flex min-w-0 flex-1 flex-col gap-1 rounded-md px-1.5 py-1"
          style={{
            backgroundColor: isLight
              ? "rgba(255, 255, 255, 0.85)"
              : "rgba(255, 255, 255, 0.08)",
          }}
        >
          <span
            className="h-1.5 w-10 rounded-full"
            style={{
              backgroundColor: isLight
                ? "rgba(15, 23, 42, 0.25)"
                : "rgba(255, 255, 255, 0.35)",
            }}
          />
          <span
            className="h-2 w-7 rounded-full"
            style={{ backgroundColor: primary }}
          />
        </div>

        {/* Mini anel do cronômetro */}
        <span
          className="flex size-7 shrink-0 items-center justify-center rounded-full p-[3px]"
          style={{
            background: `conic-gradient(from 210deg, ${primary}, ${secondary}, ${primary})`,
          }}
        >
          <span
            className="size-full rounded-full"
            style={{ backgroundColor: bg }}
          />
        </span>

        {locked ? (
          <span
            className="absolute top-1 right-1 flex size-4 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-[2px]"
            title="Tema Premium"
          >
            <LockIcon className="size-2.5" />
          </span>
        ) : null}
      </div>

      {/* Rótulo + indicador de ativo */}
      <div className="mt-1.5 flex items-center justify-between gap-1 px-0.5">
        <span className="truncate text-xs font-semibold text-ink-900">
          {theme.label}
        </span>
        {selected ? (
          <svg
            viewBox="0 0 16 16"
            className="size-3.5 shrink-0 text-brand-600 dark:text-brand-400"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="m3.5 8.5 3 3 6-6.5" />
          </svg>
        ) : null}
      </div>
    </button>
  );
}

function SunIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="size-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="8" cy="8" r="2.75" />
      <path d="M8 1.75v1.5M8 12.75v1.5M1.75 8h1.5M12.75 8h1.5M3.58 3.58l1.06 1.06M11.36 11.36l1.06 1.06M12.42 3.58l-1.06 1.06M4.64 11.36l-1.06 1.06" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="size-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M13.2 9.8A5.5 5.5 0 0 1 6.2 2.8a5.5 5.5 0 1 0 7 7Z" />
    </svg>
  );
}

function LockIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="3.5" y="7" width="9" height="6.5" rx="1.5" />
      <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
    </svg>
  );
}

function SnowflakeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M8 2v12M2.8 5l10.4 6M13.2 5 2.8 11" />
      <path d="m6.5 3.2 1.5 1.3 1.5-1.3M6.5 12.8 8 11.5l1.5 1.3" />
    </svg>
  );
}

function SparkleIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={className}
      fill="currentColor"
      aria-hidden
    >
      <path d="M8 1.5 9.5 6l4.5 1.5L9.5 9 8 13.5 6.5 9 2 7.5 6.5 6 8 1.5Z" />
    </svg>
  );
}
