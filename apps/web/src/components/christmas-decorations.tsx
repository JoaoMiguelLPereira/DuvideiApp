"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";

import { cn } from "@/lib/utils";

const DISMISS_KEY = "fokar-natal-foca-oculta";

const SEAL_MESSAGES = [
  "Ho-ho-foco! Bons estudos!",
  "Foca no Natal e nas provas!",
  "Boas festas! Só mais um Pomodoro!",
  "Até o Papai Noel revisa flashcards!",
  "Feliz Natal e ótimo semestre!",
];

/** Flocos determinísticos para não causar divergência na hidratação. */
const SNOWFLAKES = [
  { left: "4%", size: 5, duration: "13s", delay: "-2s", drift: "18px", opacity: 0.55 },
  { left: "11%", size: 7, duration: "17s", delay: "-9s", drift: "-14px", opacity: 0.45 },
  { left: "18%", size: 4, duration: "12s", delay: "-5s", drift: "12px", opacity: 0.6 },
  { left: "26%", size: 6, duration: "19s", delay: "-13s", drift: "-20px", opacity: 0.5 },
  { left: "34%", size: 5, duration: "15s", delay: "-7s", drift: "16px", opacity: 0.48 },
  { left: "42%", size: 8, duration: "21s", delay: "-3s", drift: "-18px", opacity: 0.42 },
  { left: "51%", size: 4, duration: "14s", delay: "-11s", drift: "14px", opacity: 0.58 },
  { left: "59%", size: 6, duration: "18s", delay: "-6s", drift: "-15px", opacity: 0.5 },
  { left: "67%", size: 5, duration: "13.5s", delay: "-1s", drift: "20px", opacity: 0.55 },
  { left: "75%", size: 7, duration: "20s", delay: "-15s", drift: "-12px", opacity: 0.44 },
  { left: "83%", size: 4, duration: "12.5s", delay: "-8s", drift: "16px", opacity: 0.6 },
  { left: "91%", size: 6, duration: "16.5s", delay: "-4s", drift: "-18px", opacity: 0.52 },
  { left: "96%", size: 5, duration: "15.5s", delay: "-10s", drift: "10px", opacity: 0.46 },
];

const GARLAND_BULBS = [
  { cx: 40, cy: 13, color: "#ef4444", delay: "0s" },
  { cx: 120, cy: 17, color: "#f59e0b", delay: "0.5s" },
  { cx: 200, cy: 12, color: "#22c55e", delay: "1.1s" },
  { cx: 280, cy: 16, color: "#38bdf8", delay: "1.6s" },
  { cx: 360, cy: 13, color: "#ef4444", delay: "0.3s" },
  { cx: 440, cy: 18, color: "#fbbf24", delay: "0.9s" },
  { cx: 520, cy: 12, color: "#34d399", delay: "1.4s" },
  { cx: 600, cy: 16, color: "#60a5fa", delay: "2.0s" },
  { cx: 680, cy: 13, color: "#ef4444", delay: "0.7s" },
  { cx: 760, cy: 17, color: "#f59e0b", delay: "1.3s" },
  { cx: 840, cy: 12, color: "#22c55e", delay: "1.8s" },
  { cx: 920, cy: 16, color: "#38bdf8", delay: "0.2s" },
  { cx: 1000, cy: 13, color: "#ef4444", delay: "0.8s" },
  { cx: 1080, cy: 17, color: "#fbbf24", delay: "1.5s" },
  { cx: 1160, cy: 12, color: "#34d399", delay: "2.1s" },
];

/**
 * Enfeites de Natal por tempo limitado para os temas padrão (Claro e Escuro):
 * - Fio delicado de luzinhas no topo
 * - Neve caindo suavemente no fundo
 * - Foca mascote com gorro de Papai Noel no canto inferior esquerdo
 *
 * A visibilidade é controlada via CSS (.fokar-christmas-only) para reagir
 * instantaneamente às trocas de tema e à prévia no seletor de temas.
 */
export function ChristmasDecorations() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [hopping, setHopping] = useState(false);
  const [messageIndex, setMessageIndex] = useState(-1);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(DISMISS_KEY) === "1") {
        setHidden(true);
      }
    } catch {
      // sem sessionStorage
    }
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  // Não distrai no modo foco em tela cheia
  if (pathname === "/cronometro/foco") return null;

  function handlePetSeal() {
    setHopping(false);
    requestAnimationFrame(() => setHopping(true));
    setMessageIndex((prev) => (prev + 1) % SEAL_MESSAGES.length);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setMessageIndex(-1);
      setHopping(false);
    }, 4200);
  }

  function toggleHidden(next: boolean) {
    setHidden(next);
    setMessageIndex(-1);
    try {
      if (next) sessionStorage.setItem(DISMISS_KEY, "1");
      else sessionStorage.removeItem(DISMISS_KEY);
    } catch {
      // ignora
    }
  }

  return (
    <div className="fokar-christmas-only">
      {/* Fio delicado de luzinhas de Natal no topo da tela */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-30 h-6 overflow-hidden"
      >
        <svg
          viewBox="0 0 1200 26"
          preserveAspectRatio="none"
          className="h-6 w-full"
          fill="none"
        >
          <path
            d="M0 4 Q 100 18 200 7 T 400 9 T 600 8 T 800 10 T 1000 8 T 1200 6"
            stroke="currentColor"
            className="text-ink-400/35"
            strokeWidth="1.2"
          />
          {GARLAND_BULBS.map((bulb, i) => (
            <g
              key={i}
              className="fokar-garland-bulb"
              style={
                {
                  transformOrigin: `${bulb.cx}px ${bulb.cy}px`,
                  "--bulb-delay": bulb.delay,
                } as CSSProperties
              }
            >
              <circle cx={bulb.cx} cy={bulb.cy} r="5.5" fill={bulb.color} opacity="0.24" />
              <circle cx={bulb.cx} cy={bulb.cy} r="2.6" fill={bulb.color} />
              <circle cx={bulb.cx - 0.7} cy={bulb.cy - 0.8} r="0.8" fill="#ffffff" opacity="0.85" />
            </g>
          ))}
        </svg>
      </div>

      {/* Flocos de neve suaves no fundo */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      >
        {SNOWFLAKES.map((flake, i) => (
          <span
            key={i}
            className="fokar-snowflake"
            style={
              {
                left: flake.left,
                width: `${flake.size}px`,
                height: `${flake.size}px`,
                "--flake-duration": flake.duration,
                "--flake-delay": flake.delay,
                "--flake-drift": flake.drift,
                "--flake-opacity": flake.opacity,
              } as CSSProperties
            }
          />
        ))}
      </div>

      {/* Foca natalina no canto inferior esquerdo */}
      <div className="fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom))] left-3 z-30 md:bottom-4 md:left-4">
        {hidden ? (
          <button
            type="button"
            onClick={() => toggleHidden(false)}
            title="Mostrar foca de Natal"
            aria-label="Mostrar foca de Natal"
            className="grid size-9 place-items-center rounded-full bg-surface/90 text-sm shadow-md ring-1 ring-ink-200/80 backdrop-blur transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <MiniSantaHatIcon />
          </button>
        ) : (
          <div className="group relative flex items-end">
            {/* Balão de fala ao clicar na foca */}
            {messageIndex >= 0 ? (
              <div
                role="status"
                className="fokar-pop absolute bottom-full left-1 mb-2 w-max max-w-[14rem] rounded-2xl rounded-bl-sm bg-surface/95 px-3 py-2 text-xs font-medium text-ink-800 shadow-lg ring-1 ring-ink-200/80 backdrop-blur"
              >
                {SEAL_MESSAGES[messageIndex]}
              </div>
            ) : null}

            {/* Botão sutil para recolher a foca */}
            <button
              type="button"
              onClick={() => toggleHidden(true)}
              title="Esconder foca de Natal"
              aria-label="Esconder foca de Natal"
              className="absolute -top-1 -right-1 z-10 grid size-5 place-items-center rounded-full bg-surface/90 text-[11px] font-bold text-ink-500 opacity-0 shadow-sm ring-1 ring-ink-200 transition-opacity hover:text-ink-900 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 group-hover:opacity-100 max-md:opacity-80"
            >
              ×
            </button>

            <button
              type="button"
              onClick={handlePetSeal}
              aria-label="Foca natalina do Kfokar — clique para uma mensagem de boas festas"
              title="Foca de Natal (clique!)"
              className={cn(
                "relative block cursor-pointer rounded-2xl p-0.5 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500",
                hopping ? "fokar-seal-hop" : "fokar-seal-float",
              )}
            >
              <SantaSealSvg className="h-[4.25rem] w-[4.25rem] drop-shadow-[0_6px_12px_rgba(15,23,42,0.22)] sm:h-[4.75rem] sm:w-[4.75rem]" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/** Ilustração SVG da foca mascote com gorro de Papai Noel e cachecol festivo. */
function SantaSealSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      fill="none"
      aria-hidden
    >
      {/* Sombra na neve */}
      <ellipse cx="58" cy="109" rx="34" ry="6" fill="#0f172a" opacity="0.16" />

      {/* Montinho fofo de neve embaixo da foca */}
      <path
        d="M20 107 C24 98, 40 97, 56 99 C72 96, 92 98, 98 107 C88 112, 32 112, 20 107 Z"
        fill="#f0f9ff"
        stroke="#bae6fd"
        strokeWidth="1.5"
      />

      {/* Nadadeira traseira (cauda) */}
      <path
        d="M84 91 C97 86, 105 90, 103 97 C101 103, 91 104, 81 100 Z"
        fill="#94a3b8"
        stroke="#475569"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Corpo fofinho da foca */}
      <path
        d="M28 96 C25 74, 34 52, 54 48 C74 45, 89 62, 88 86 C88 99, 77 104, 58 104 C40 104, 29 102, 28 96 Z"
        fill="#cbd5e1"
        stroke="#475569"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Barriguinha mais clara */}
      <ellipse cx="54" cy="84" rx="19" ry="15" fill="#f1f5f9" />

      {/* Nadadeiras laterais */}
      <path
        d="M32 82 C21 85, 18 93, 24 97 C30 100, 38 95, 40 89"
        fill="#cbd5e1"
        stroke="#475569"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M74 83 C83 87, 85 95, 79 98 C74 100, 68 95, 67 89"
        fill="#cbd5e1"
        stroke="#475569"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Cachecol natalino vermelho e verde */}
      <path
        d="M36 69 C45 76, 67 76, 75 68 C77 72, 76 77, 73 79 C63 85, 45 84, 36 78 C34 75, 34 71, 36 69 Z"
        fill="#dc2626"
        stroke="#7f1d1d"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Listras verdes no cachecol */}
      <path d="M46 74 L44 80" stroke="#22c55e" strokeWidth="3" strokeLinecap="round" />
      <path d="M58 75 L57 82" stroke="#fbbf24" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M68 73 L69 79" stroke="#22c55e" strokeWidth="3" strokeLinecap="round" />
      {/* Ponta solta do cachecol */}
      <path
        d="M64 77 L71 92 C72 94, 65 96, 62 94 L57 79 Z"
        fill="#dc2626"
        stroke="#7f1d1d"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      {/* Cabeça redondinha */}
      <circle
        cx="55"
        cy="52"
        r="23"
        fill="#dce4ee"
        stroke="#475569"
        strokeWidth="2.4"
      />

      {/* Bochechas rosadas */}
      <ellipse cx="40" cy="58" rx="4.2" ry="2.6" fill="#fda4af" opacity="0.7" />
      <ellipse cx="70" cy="58" rx="4.2" ry="2.6" fill="#fda4af" opacity="0.7" />

      {/* Olhos brilhantes */}
      <circle cx="45.5" cy="50" r="3.6" fill="#0f172a" />
      <circle cx="44.3" cy="48.8" r="1.2" fill="#ffffff" />
      <circle cx="64.5" cy="50" r="3.6" fill="#0f172a" />
      <circle cx="63.3" cy="48.8" r="1.2" fill="#ffffff" />

      {/* Focinho fofo */}
      <ellipse cx="55" cy="59.5" rx="9.5" ry="6.2" fill="#f8fafc" />
      {/* Narizinho */}
      <ellipse cx="55" cy="56.5" rx="3.4" ry="2.3" fill="#1e293b" />
      {/* Sorriso de foca */}
      <path
        d="M51 60.5 Q53 63 55 60.5 Q57 63 59 60.5"
        stroke="#334155"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Bigodinhos */}
      <path d="M43 58 L35 56.5 M43 60.5 L35 61.5" stroke="#64748b" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M67 58 L75 56.5 M67 60.5 L75 61.5" stroke="#64748b" strokeWidth="1.4" strokeLinecap="round" />

      {/* Gorro de Papai Noel */}
      <path
        d="M35 37 C37 16, 61 9, 77 19 C85 24, 90 32, 93 38 C87 38, 82 35, 76 34 C66 31, 48 31, 35 37 Z"
        fill="#dc2626"
        stroke="#7f1d1d"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Brilho sutil no gorro */}
      <path
        d="M44 26 C50 18, 62 16, 70 19"
        stroke="#fca5a5"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.55"
      />
      {/* Faixa branca felpuda do gorro */}
      <rect
        x="31"
        y="32"
        width="48"
        height="10"
        rx="5"
        fill="#ffffff"
        stroke="#cbd5e1"
        strokeWidth="1.8"
      />
      {/* Pompom branco */}
      <circle
        cx="94"
        cy="39"
        r="6.2"
        fill="#ffffff"
        stroke="#cbd5e1"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function MiniSantaHatIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden>
      <path
        d="M4 16 C6 8, 13 5, 19 10 C20 11, 21 13, 21 15 C18 14, 11 13, 4 16 Z"
        fill="#dc2626"
        stroke="#991b1b"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <rect
        x="3"
        y="14.5"
        width="14.5"
        height="4"
        rx="2"
        fill="#ffffff"
        stroke="#cbd5e1"
        strokeWidth="1.2"
      />
      <circle cx="20.5" cy="15.5" r="2.3" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.1" />
    </svg>
  );
}
