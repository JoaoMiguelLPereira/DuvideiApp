"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";

import { Button } from "@/components/ui/button";

/**
 * Tour guiado pelo app: aparece sozinho na primeira vez que a pessoa entra
 * (neste aparelho) e pode ser refeito pela página /tutorial. Cada passo pode
 * abrir uma página e destacar um elemento marcado com `data-tour="..."`.
 */

type Step = {
  /** página que o passo abre */
  href?: string;
  /** valor de `data-tour` do elemento destacado; sem ele, o cartão fica no meio */
  target?: string;
  title: string;
  text: string;
};

const STEPS: Step[] = [
  {
    title: "Bem-vindo ao Fokar!",
    text: "Em um minutinho a gente te mostra o que dá para fazer aqui: cronômetro, cronograma, aulas, provas antigas, flashcards, grupos e mais. Bora?",
  },
  {
    href: "/painel",
    target: "timer",
    title: "Cronômetro de estudo",
    text: "Escolha a matéria e dê play. Todo tempo estudado vira estatística e aparece no seu perfil. Poste no feed uma sessão de 10 min ou mais (ou faça flashcards) para acender o 🔥 do dia. Dá para usar o modo Pomodoro também.",
  },
  {
    href: "/painel",
    target: "agenda",
    title: "Agenda",
    text: "Anote provas, trabalhos e listas com a data. O site te lembra do que está chegando e o cronograma dá mais tempo para essas matérias.",
  },
  {
    href: "/painel",
    target: "materias",
    title: "Sua grade de horários",
    text: "Comece por aqui: adicione as aulas do período (a matéria entra junto) e outras atividades fixas, como estágio ou academia. Tudo no site fica organizado por elas.",
  },
  {
    href: "/cronograma",
    target: "cronograma",
    title: "Cronograma de estudos",
    text: "Diga quantas horas quer estudar por semana e quando está livre: o site monta o plano sozinho, sem bater com as aulas. Depois é só ajustar e acompanhar o planejado x estudado.",
  },
  {
    href: "/aulas",
    target: "nav-/estudar",
    title: "Aulas e provas anteriores",
    text: "Ficam no menu Estudar. Conteúdo explicado passo a passo e provas antigas das faculdades com a resolução escondida em cada questão. Tente antes de olhar!",
  },
  {
    href: "/aulas",
    target: "nav-/estudar",
    title: "Flashcards",
    text: "Também no menu Estudar. Revise com repetição espaçada: o site mostra cada cartão na hora certa para você não esquecer.",
  },
  {
    href: "/biblioteca",
    target: "nav-/estudar",
    title: "Biblioteca",
    text: "Também no menu Estudar: provas, listas e resumos em PDF enviados pela galera. Salve os que gostar e envie os seus.",
  },
  {
    href: "/grupos",
    target: "grupos",
    title: "Grupos de estudo",
    text: "Crie um grupo, mande o link para os amigos e estudem juntos: mural de mensagens, quem está estudando agora e ranking de horas da semana.",
  },
  {
    href: "/feed",
    target: "nav-/feed",
    title: "Feed",
    text: "Publique suas sessões de estudo, siga pessoas e acompanhe o que a galera está estudando.",
  },
  {
    target: "ajuda",
    title: "Ajuda e avaliação",
    text: "Aqui você refaz este tutorial quando quiser e conta o que pode melhorar no site. Bons estudos! 🚀",
  },
];

const START_EVENT = "fokar:start-tour";

function storageKey(userId: string) {
  return `fokar:tour:${userId}`;
}

function readStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return "done";
  }
}

function writeStorage(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // navegador restrito (ex.: webview/modo privado): segue sem persistir
  }
}

/** Começa o tour de qualquer lugar (ex.: botão da página /tutorial). */
export function startTour() {
  window.dispatchEvent(new Event(START_EVENT));
}

/** O elemento visível com `data-tour` (a barra do celular e a do topo têm o mesmo). */
function findTarget(name: string): HTMLElement | null {
  const all = document.querySelectorAll<HTMLElement>(`[data-tour="${CSS.escape(name)}"]`);
  for (const element of all) {
    if (element.getClientRects().length > 0) return element;
  }
  return null;
}

type Rect = { top: number; left: number; width: number; height: number };

/** Salva na conta que o tutorial foi visto (vale para todos os aparelhos). */
function saveCompleted() {
  void fetch("/api/me/tour", { method: "POST" }).catch(() => undefined);
}

export function AppTour({
  userId,
  firstName,
  completed = false,
}: {
  userId: string;
  firstName: string;
  /** a conta já concluiu ou pulou o tutorial: não abre sozinho */
  completed?: boolean;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [step, setStep] = useState<number | null>(null);
  const [rect, setRect] = useState<Rect | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [cardSize, setCardSize] = useState({ width: 0, height: 0 });

  // primeira vez neste aparelho: abre sozinho; e escuta o botão "refazer"
  useEffect(() => {
    const saved = readStorage(storageKey(userId));
    if (completed) {
      // conta antiga ou já viu em outro aparelho: não abre sozinho
      if (saved !== "done") writeStorage(storageKey(userId), "done");
    } else if (saved === null) setStep(0);
    else if (saved === "done") saveCompleted();
    else if (Number.isInteger(Number(saved))) setStep(Number(saved));

    const start = () => setStep(0);
    window.addEventListener(START_EVENT, start);
    return () => window.removeEventListener(START_EVENT, start);
  }, [userId, completed]);

  const finish = useCallback(() => {
    writeStorage(storageKey(userId), "done");
    saveCompleted();
    setStep(null);
    setRect(null);
  }, [userId]);

  const current = step !== null ? STEPS[step] : null;

  // guarda o passo, para continuar de onde parou se a página recarregar
  useEffect(() => {
    if (step !== null) writeStorage(storageKey(userId), String(step));
  }, [step, userId]);

  // abre a página do passo
  useEffect(() => {
    if (current?.href && pathname !== current.href) router.push(current.href);
  }, [current, pathname, router]);

  // acha o elemento (a página pode ainda estar carregando) e acompanha rolagem/tamanho
  useEffect(() => {
    if (!current?.target) {
      setRect(null);
      return;
    }
    if (current.href && pathname !== current.href) return;

    let element: HTMLElement | null = null;
    let frame = 0;
    let measureFrame = 0;
    const startedAt = Date.now();

    const measure = () => {
      if (!element) return;
      const box = element.getBoundingClientRect();
      const next: Rect = {
        top: Math.round(box.top),
        left: Math.round(box.left),
        width: Math.round(box.width),
        height: Math.round(box.height),
      };
      setRect((prev) =>
        prev &&
        prev.top === next.top &&
        prev.left === next.left &&
        prev.width === next.width &&
        prev.height === next.height
          ? prev
          : next,
      );
    };

    const scheduleMeasure = () => {
      if (measureFrame) return;
      measureFrame = window.requestAnimationFrame(() => {
        measureFrame = 0;
        measure();
      });
    };

    const look = () => {
      element = findTarget(current.target!);
      if (element) {
        const box = element.getBoundingClientRect();
        const fullyVisible = box.top >= 64 && box.bottom <= window.innerHeight - 80;
        if (!fullyVisible) element.scrollIntoView({ block: box.height > window.innerHeight * 0.6 ? "start" : "center", behavior: "smooth" });
        measure();
        return;
      }
      // não achou em 4 s: mostra o cartão no meio mesmo
      if (Date.now() - startedAt > 4000) {
        setRect(null);
        return;
      }
      frame = window.requestAnimationFrame(look);
    };
    setRect(null);
    look();

    window.addEventListener("scroll", scheduleMeasure, { capture: true, passive: true });
    window.addEventListener("resize", scheduleMeasure, { passive: true });
    const interval = window.setInterval(measure, 400);
    return () => {
      window.cancelAnimationFrame(frame);
      window.cancelAnimationFrame(measureFrame);
      window.removeEventListener("scroll", scheduleMeasure, true);
      window.removeEventListener("resize", scheduleMeasure);
      window.clearInterval(interval);
    };
  }, [current, pathname]);

  useLayoutEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const width = card.offsetWidth;
    const height = card.offsetHeight;
    setCardSize((prev) =>
      prev.width === width && prev.height === height ? prev : { width, height },
    );
  }, [step, rect]);

  // Esc fecha, setas andam
  useEffect(() => {
    if (step === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") finish();
      if (event.key === "ArrowRight") setStep((value) => (value !== null && value < STEPS.length - 1 ? value + 1 : value));
      if (event.key === "ArrowLeft") setStep((value) => (value !== null && value > 0 ? value - 1 : value));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step, finish]);

  useEffect(() => {
    cardRef.current?.focus();
  }, [step]);

  if (step === null || !current) return null;

  const last = step === STEPS.length - 1;
  const pad = 6;
  const gap = 12;
  const margin = 12;

  // posição do cartão: embaixo do destaque, ou em cima se não couber; centro sem destaque
  let cardStyle: CSSProperties;
  if (rect && cardSize.width > 0) {
    const viewW = window.innerWidth;
    const viewH = window.innerHeight;
    const below = rect.top + rect.height + pad + gap;
    const above = rect.top - pad - gap - cardSize.height;
    let top = below + cardSize.height <= viewH - margin ? below : above >= margin ? above : Math.max(margin, viewH - cardSize.height - margin);
    top = Math.max(margin, top);
    const left = Math.min(Math.max(margin, rect.left + rect.width / 2 - cardSize.width / 2), viewW - cardSize.width - margin);
    cardStyle = { top, left };
  } else {
    cardStyle = { top: "50%", left: "50%", transform: "translate(-50%, -50%)" };
  }

  const title = step === 0 ? `Bem-vindo ao Fokar, ${firstName}!` : current.title;

  return (
    <div className="fixed inset-0 z-[100]" aria-live="polite">
      {/* fundo escuro com um "buraco" no elemento destacado (SVG leve na viewport, sem box-shadow gigante) */}
      {rect ? (
        <>
          <svg
            aria-hidden
            className="pointer-events-none fixed inset-0 h-full w-full"
          >
            <defs>
              <mask id="fokar-tour-mask">
                <rect width="100%" height="100%" fill="white" />
                <rect
                  x={rect.left - pad}
                  y={rect.top - pad}
                  width={rect.width + pad * 2}
                  height={rect.height + pad * 2}
                  rx="12"
                  fill="black"
                />
              </mask>
            </defs>
            <rect
              width="100%"
              height="100%"
              fill="rgba(10, 11, 14, 0.6)"
              mask="url(#fokar-tour-mask)"
            />
          </svg>
          <div
            aria-hidden
            className="pointer-events-none fixed rounded-xl ring-2 ring-brand-500"
            style={{
              top: rect.top - pad,
              left: rect.left - pad,
              width: rect.width + pad * 2,
              height: rect.height + pad * 2,
            }}
          />
        </>
      ) : (
        <div aria-hidden className="fixed inset-0 bg-[rgba(10,11,14,0.6)]" />
      )}
      {/* bloqueia cliques no site enquanto o tour está aberto */}
      <div className="fixed inset-0" onClick={(event) => event.stopPropagation()} />

      <div
        ref={cardRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="tour-title"
        aria-describedby="tour-text"
        tabIndex={-1}
        className="fixed w-[min(22rem,calc(100vw-1.5rem))] rounded-2xl bg-surface p-5 shadow-2xl ring-1 ring-ink-200 outline-none"
        style={cardStyle}
      >
        <p className="text-xs font-medium tabular-nums text-ink-400">
          {step + 1} de {STEPS.length}
        </p>
        <h2 id="tour-title" className="mt-1 text-lg font-semibold text-ink-900">
          {title}
        </h2>
        <p id="tour-text" className="mt-1.5 text-sm leading-relaxed text-ink-600">
          {current.text}
        </p>

        <div className="mt-4 flex items-center gap-1" aria-hidden>
          {STEPS.map((_, index) => (
            <span
              key={index}
              className={index === step ? "h-1.5 w-4 rounded-full bg-brand-600" : "h-1.5 w-1.5 rounded-full bg-ink-200"}
            />
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between gap-2">
          <Button size="sm" variant="ghost" onClick={finish}>
            {last ? "Fechar" : "Pular tutorial"}
          </Button>
          <div className="flex gap-2">
            {step > 0 ? (
              <Button size="sm" variant="secondary" onClick={() => setStep(step - 1)}>
                Voltar
              </Button>
            ) : null}
            <Button size="sm" onClick={() => (last ? finish() : setStep(step + 1))}>
              {last ? "Concluir" : step === 0 ? "Começar" : "Próximo"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
