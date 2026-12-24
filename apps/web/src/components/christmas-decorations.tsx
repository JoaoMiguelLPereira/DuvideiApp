"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";

import { cn } from "@/lib/utils";

const CHRISTMAS_DISMISS_KEY = "fokar-natal-foca-oculta";
const NEWYEAR_DISMISS_KEY = "fokar-ano-novo-foca-oculta";

const CHRISTMAS_MESSAGES = [
  "Ho-ho-foco! Bons estudos!",
  "Foca no Natal e nas provas!",
  "Boas festas! Só mais um Pomodoro!",
  "Até o Papai Noel revisa flashcards!",
  "Feliz Natal e ótimo semestre!",
];

const NEWYEAR_MESSAGES = [
  "Feliz Ano Novo! Foco total no novo ciclo!",
  "Que venham muitas aprovações no novo ano!",
  "Bora começar o ano no ritmo certo!",
  "Meta de Ano Novo: manter a sequência!",
  "Boas festas e um semestre incrível!",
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

/** Confetes e estrelinhas douradas/champanhe para o Ano Novo. */
const CONFETTI = [
  { left: "5%", w: 6, h: 6, color: "#fbbf24", duration: "14s", delay: "-3s", drift: "16px", opacity: 0.6, round: true },
  { left: "13%", w: 7, h: 4, color: "#fde68a", duration: "18s", delay: "-10s", drift: "-14px", opacity: 0.55, round: false },
  { left: "21%", w: 5, h: 5, color: "#f59e0b", duration: "13s", delay: "-6s", drift: "14px", opacity: 0.58, round: true },
  { left: "30%", w: 8, h: 4, color: "#e2e8f0", duration: "19s", delay: "-14s", drift: "-18px", opacity: 0.52, round: false },
  { left: "39%", w: 5, h: 5, color: "#fbbf24", duration: "15s", delay: "-2s", drift: "18px", opacity: 0.56, round: true },
  { left: "48%", w: 7, h: 4, color: "#93c5fd", duration: "20s", delay: "-9s", drift: "-16px", opacity: 0.5, round: false },
  { left: "57%", w: 6, h: 6, color: "#fde68a", duration: "14.5s", delay: "-5s", drift: "14px", opacity: 0.6, round: true },
  { left: "66%", w: 7, h: 4, color: "#f59e0b", duration: "17.5s", delay: "-12s", drift: "-15px", opacity: 0.54, round: false },
  { left: "75%", w: 5, h: 5, color: "#e2e8f0", duration: "13.5s", delay: "-1s", drift: "18px", opacity: 0.56, round: true },
  { left: "84%", w: 8, h: 4, color: "#fbbf24", duration: "18.5s", delay: "-7s", drift: "-14px", opacity: 0.55, round: false },
  { left: "93%", w: 5, h: 5, color: "#fde68a", duration: "15.5s", delay: "-11s", drift: "12px", opacity: 0.58, round: true },
];

const CHRISTMAS_BULBS = [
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

const NEWYEAR_BULBS = [
  { cx: 40, cy: 13, color: "#fbbf24", delay: "0s" },
  { cx: 120, cy: 17, color: "#fef08a", delay: "0.4s" },
  { cx: 200, cy: 12, color: "#f59e0b", delay: "0.9s" },
  { cx: 280, cy: 16, color: "#e2e8f0", delay: "1.5s" },
  { cx: 360, cy: 13, color: "#fbbf24", delay: "0.2s" },
  { cx: 440, cy: 18, color: "#fde68a", delay: "0.8s" },
  { cx: 520, cy: 12, color: "#93c5fd", delay: "1.3s" },
  { cx: 600, cy: 16, color: "#fbbf24", delay: "1.9s" },
  { cx: 680, cy: 13, color: "#fef08a", delay: "0.6s" },
  { cx: 760, cy: 17, color: "#f59e0b", delay: "1.2s" },
  { cx: 840, cy: 12, color: "#e2e8f0", delay: "1.7s" },
  { cx: 920, cy: 16, color: "#fbbf24", delay: "0.3s" },
  { cx: 1000, cy: 13, color: "#fde68a", delay: "1.0s" },
  { cx: 1080, cy: 17, color: "#93c5fd", delay: "1.6s" },
  { cx: 1160, cy: 12, color: "#fbbf24", delay: "2.1s" },
];

/**
 * Enfeites sazonais controlados via CSS (data-holiday="christmas" | "newyear"):
 * - Natal (1º a 26 de dezembro): luzinhas coloridas, neve e foca de gorro de Papai Noel
 * - Ano Novo (27 de dezembro a 6 de janeiro): luzinhas douradas, confetes e foca de Réveillon
 */
export function ChristmasDecorations() {
  const pathname = usePathname();
  // Não distrai no modo foco em tela cheia
  if (pathname === "/cronometro/foco") return null;

  return (
    <>
      <ChristmasOverlay />
      <NewYearOverlay />
    </>
  );
}

function useSealInteraction(dismissKey: string, messages: string[]) {
  const [hidden, setHidden] = useState(false);
  const [hopping, setHopping] = useState(false);
  const [messageIndex, setMessageIndex] = useState(-1);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(dismissKey) === "1") {
        setHidden(true);
      }
    } catch {
      // sem sessionStorage
    }
  }, [dismissKey]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  function pet() {
    setHopping(false);
    requestAnimationFrame(() => setHopping(true));
    setMessageIndex((prev) => (prev + 1) % messages.length);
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
      if (next) sessionStorage.setItem(dismissKey, "1");
      else sessionStorage.removeItem(dismissKey);
    } catch {
      // ignora
    }
  }

  return {
    hidden,
    hopping,
    message: messageIndex >= 0 ? messages[messageIndex] : null,
    pet,
    toggleHidden,
  };
}

function ChristmasOverlay() {
  const seal = useSealInteraction(CHRISTMAS_DISMISS_KEY, CHRISTMAS_MESSAGES);

  return (
    <div className="fokar-christmas-only">
      {/* Fio delicado de luzinhas de Natal no topo da tela */}
      <TopGarland bulbs={CHRISTMAS_BULBS} />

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
      <SealCorner
        hidden={seal.hidden}
        hopping={seal.hopping}
        message={seal.message}
        onPet={seal.pet}
        onToggleHidden={seal.toggleHidden}
        showLabel="Mostrar foca de Natal"
        hideLabel="Esconder foca de Natal"
        petLabel="Foca natalina do Kfokar — clique para uma mensagem de boas festas"
        petTitle="Foca de Natal (clique!)"
        miniIcon={<MiniSantaHatIcon />}
        mascot={
          <SantaSealSvg className="h-[4.25rem] w-[4.25rem] drop-shadow-[0_6px_12px_rgba(15,23,42,0.22)] sm:h-[4.75rem] sm:w-[4.75rem]" />
        }
      />
    </div>
  );
}

function NewYearOverlay() {
  const seal = useSealInteraction(NEWYEAR_DISMISS_KEY, NEWYEAR_MESSAGES);

  return (
    <div className="fokar-newyear-only">
      {/* Fio delicado de luzinhas douradas e prateadas no topo */}
      <TopGarland bulbs={NEWYEAR_BULBS} />

      {/* Confetes/brilhos dourados suaves caindo no fundo */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      >
        {CONFETTI.map((piece, i) => (
          <span
            key={i}
            className="fokar-confetti"
            style={
              {
                left: piece.left,
                width: `${piece.w}px`,
                height: `${piece.h}px`,
                backgroundColor: piece.color,
                borderRadius: piece.round ? "9999px" : "2px",
                boxShadow: `0 0 6px ${piece.color}88`,
                "--flake-duration": piece.duration,
                "--flake-delay": piece.delay,
                "--flake-drift": piece.drift,
                "--flake-opacity": piece.opacity,
              } as CSSProperties
            }
          />
        ))}
      </div>

      {/* Foca de Ano Novo no canto inferior esquerdo */}
      <SealCorner
        hidden={seal.hidden}
        hopping={seal.hopping}
        message={seal.message}
        onPet={seal.pet}
        onToggleHidden={seal.toggleHidden}
        showLabel="Mostrar foca de Ano Novo"
        hideLabel="Esconder foca de Ano Novo"
        petLabel="Foca de Ano Novo do Kfokar — clique para uma mensagem de Ano Novo"
        petTitle="Foca de Ano Novo (clique!)"
        miniIcon={<MiniSparkleIcon />}
        mascot={
          <NewYearSealSvg className="h-[4.25rem] w-[4.25rem] drop-shadow-[0_6px_12px_rgba(15,23,42,0.22)] sm:h-[4.75rem] sm:w-[4.75rem]" />
        }
      />
    </div>
  );
}

function TopGarland({
  bulbs,
}: {
  bulbs: { cx: number; cy: number; color: string; delay: string }[];
}) {
  return (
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
        {bulbs.map((bulb, i) => (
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
  );
}

function SealCorner({
  hidden,
  hopping,
  message,
  onPet,
  onToggleHidden,
  showLabel,
  hideLabel,
  petLabel,
  petTitle,
  miniIcon,
  mascot,
}: {
  hidden: boolean;
  hopping: boolean;
  message: string | null;
  onPet: () => void;
  onToggleHidden: (next: boolean) => void;
  showLabel: string;
  hideLabel: string;
  petLabel: string;
  petTitle: string;
  miniIcon: React.ReactNode;
  mascot: React.ReactNode;
}) {
  return (
    <div className="fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom))] left-3 z-30 md:bottom-4 md:left-4">
      {hidden ? (
        <button
          type="button"
          onClick={() => onToggleHidden(false)}
          title={showLabel}
          aria-label={showLabel}
          className="grid size-9 place-items-center rounded-full bg-surface/90 text-sm shadow-md ring-1 ring-ink-200/80 backdrop-blur transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
        >
          {miniIcon}
        </button>
      ) : (
        <div className="group relative flex items-end">
          {message ? (
            <div
              role="status"
              className="fokar-pop absolute bottom-full left-1 mb-2 w-max max-w-[14rem] rounded-2xl rounded-bl-sm bg-surface/95 px-3 py-2 text-xs font-medium text-ink-800 shadow-lg ring-1 ring-ink-200/80 backdrop-blur"
            >
              {message}
            </div>
          ) : null}

          <button
            type="button"
            onClick={() => onToggleHidden(true)}
            title={hideLabel}
            aria-label={hideLabel}
            className="absolute -top-1 -right-1 z-10 grid size-5 place-items-center rounded-full bg-surface/90 text-[11px] font-bold text-ink-500 opacity-0 shadow-sm ring-1 ring-ink-200 transition-opacity hover:text-ink-900 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 group-hover:opacity-100 max-md:opacity-80"
          >
            ×
          </button>

          <button
            type="button"
            onClick={onPet}
            aria-label={petLabel}
            title={petTitle}
            className={cn(
              "relative block cursor-pointer rounded-2xl p-0.5 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500",
              hopping ? "fokar-seal-hop" : "fokar-seal-float",
            )}
          >
            {mascot}
          </button>
        </div>
      )}
    </div>
  );
}

/** Ilustração SVG da foca mascote com gorro de Papai Noel e cachecol festivo. */
function SantaSealSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden>
      <ellipse cx="58" cy="109" rx="34" ry="6" fill="#0f172a" opacity="0.16" />
      <path
        d="M20 107 C24 98, 40 97, 56 99 C72 96, 92 98, 98 107 C88 112, 32 112, 20 107 Z"
        fill="#f0f9ff"
        stroke="#bae6fd"
        strokeWidth="1.5"
      />
      <path
        d="M84 91 C97 86, 105 90, 103 97 C101 103, 91 104, 81 100 Z"
        fill="#94a3b8"
        stroke="#475569"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M28 96 C25 74, 34 52, 54 48 C74 45, 89 62, 88 86 C88 99, 77 104, 58 104 C40 104, 29 102, 28 96 Z"
        fill="#cbd5e1"
        stroke="#475569"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <ellipse cx="54" cy="84" rx="19" ry="15" fill="#f1f5f9" />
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
      {/* Cachecol natalino */}
      <path
        d="M36 69 C45 76, 67 76, 75 68 C77 72, 76 77, 73 79 C63 85, 45 84, 36 78 C34 75, 34 71, 36 69 Z"
        fill="#dc2626"
        stroke="#7f1d1d"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M46 74 L44 80" stroke="#22c55e" strokeWidth="3" strokeLinecap="round" />
      <path d="M58 75 L57 82" stroke="#fbbf24" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M68 73 L69 79" stroke="#22c55e" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M64 77 L71 92 C72 94, 65 96, 62 94 L57 79 Z"
        fill="#dc2626"
        stroke="#7f1d1d"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Cabeça e rostinho */}
      <circle cx="55" cy="52" r="23" fill="#dce4ee" stroke="#475569" strokeWidth="2.4" />
      <ellipse cx="40" cy="58" rx="4.2" ry="2.6" fill="#fda4af" opacity="0.7" />
      <ellipse cx="70" cy="58" rx="4.2" ry="2.6" fill="#fda4af" opacity="0.7" />
      <circle cx="45.5" cy="50" r="3.6" fill="#0f172a" />
      <circle cx="44.3" cy="48.8" r="1.2" fill="#ffffff" />
      <circle cx="64.5" cy="50" r="3.6" fill="#0f172a" />
      <circle cx="63.3" cy="48.8" r="1.2" fill="#ffffff" />
      <ellipse cx="55" cy="59.5" rx="9.5" ry="6.2" fill="#f8fafc" />
      <ellipse cx="55" cy="56.5" rx="3.4" ry="2.3" fill="#1e293b" />
      <path
        d="M51 60.5 Q53 63 55 60.5 Q57 63 59 60.5"
        stroke="#334155"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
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
      <path
        d="M44 26 C50 18, 62 16, 70 19"
        stroke="#fca5a5"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.55"
      />
      <rect x="31" y="32" width="48" height="10" rx="5" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.8" />
      <circle cx="94" cy="39" r="6.2" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.8" />
    </svg>
  );
}

/** Ilustração SVG da foca mascote vestida para o Ano Novo (cartola festiva e gravata dourada). */
function NewYearSealSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden>
      {/* Estrelinhas cintilantes ao redor */}
      <path
        d="M19 30 L21 35 L26 37 L21 39 L19 44 L17 39 L12 37 L17 35 Z"
        fill="#fbbf24"
      />
      <path
        d="M96 24 L97.5 28 L101.5 29.5 L97.5 31 L96 35 L94.5 31 L90.5 29.5 L94.5 28 Z"
        fill="#fde68a"
      />
      <circle cx="98" cy="52" r="2.2" fill="#fbbf24" />
      <circle cx="22" cy="58" r="1.8" fill="#fde68a" />

      {/* Sombra */}
      <ellipse cx="58" cy="109" rx="34" ry="6" fill="#0f172a" opacity="0.16" />

      {/* Nadadeira traseira */}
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

      {/* Gravatinha borboleta dourada de Réveillon */}
      <path
        d="M55 75 L43 70 L43 81 Z M55 75 L67 70 L67 81 Z"
        fill="#fbbf24"
        stroke="#b45309"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="55" cy="75.5" r="3.4" fill="#fde68a" stroke="#b45309" strokeWidth="1.5" />

      {/* Cabeça e rostinho */}
      <circle cx="55" cy="52" r="23" fill="#dce4ee" stroke="#475569" strokeWidth="2.4" />
      <ellipse cx="40" cy="58" rx="4.2" ry="2.6" fill="#fda4af" opacity="0.7" />
      <ellipse cx="70" cy="58" rx="4.2" ry="2.6" fill="#fda4af" opacity="0.7" />
      <circle cx="45.5" cy="50" r="3.6" fill="#0f172a" />
      <circle cx="44.3" cy="48.8" r="1.2" fill="#ffffff" />
      <circle cx="64.5" cy="50" r="3.6" fill="#0f172a" />
      <circle cx="63.3" cy="48.8" r="1.2" fill="#ffffff" />
      <ellipse cx="55" cy="59.5" rx="9.5" ry="6.2" fill="#f8fafc" />
      <ellipse cx="55" cy="56.5" rx="3.4" ry="2.3" fill="#1e293b" />
      <path
        d="M51 60.5 Q53 63 55 60.5 Q57 63 59 60.5"
        stroke="#334155"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M43 58 L35 56.5 M43 60.5 L35 61.5" stroke="#64748b" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M67 58 L75 56.5 M67 60.5 L75 61.5" stroke="#64748b" strokeWidth="1.4" strokeLinecap="round" />

      {/* Cartola festiva de Ano Novo (azul-noite + faixa dourada + estrela) */}
      <g transform="rotate(-7 55 32)">
        <path
          d="M39 33 L42 12 C42 10, 68 10, 68 12 L71 33 Z"
          fill="#1e293b"
          stroke="#0f172a"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Faixa dourada */}
        <path d="M40 27 L70 27 L70.7 32 L39.3 32 Z" fill="#fbbf24" />
        {/* Estrelinha na cartola */}
        <path
          d="M55 15 L56.4 18.6 L60 20 L56.4 21.4 L55 25 L53.6 21.4 L50 20 L53.6 18.6 Z"
          fill="#fef08a"
        />
        {/* Aba da cartola */}
        <rect
          x="32"
          y="31"
          width="46"
          height="6.5"
          rx="3.25"
          fill="#1e293b"
          stroke="#0f172a"
          strokeWidth="2"
        />
      </g>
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
      <rect x="3" y="14.5" width="14.5" height="4" rx="2" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
      <circle cx="20.5" cy="15.5" r="2.3" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.1" />
    </svg>
  );
}

function MiniSparkleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden>
      <path
        d="M12 2.5 L14.2 9.2 L21 11.5 L14.2 13.8 L12 20.5 L9.8 13.8 L3 11.5 L9.8 9.2 Z"
        fill="#fbbf24"
        stroke="#d97706"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <circle cx="18.5" cy="5.5" r="1.5" fill="#fde68a" />
    </svg>
  );
}
