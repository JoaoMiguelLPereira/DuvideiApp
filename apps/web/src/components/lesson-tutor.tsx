"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";

import { Button } from "@/components/ui/button";
import { XIcon } from "@/components/ui/icons";
import { UserMathText } from "@/components/user-math-text";
import { cn } from "@/lib/utils";

type Message = { role: "user" | "assistant"; content: string };

const MAX_QUESTION = 2000;

const SUGGESTIONS = [
  "Me explica essa aula de outro jeito",
  "Qual o erro mais comum nesse assunto?",
  "Me dá um exercício parecido com os da aula",
];

/**
 * Botão flutuante na página da aula que abre uma conversa com o tutor. A
 * conversa vive só na página: ao sair da aula, ela some.
 */
export function LessonTutor({
  courseToken,
  lessonToken,
  lessonTitle,
}: {
  courseToken: string;
  lessonToken: string;
  lessonTitle: string;
}) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abort = useRef<AbortController | null>(null);
  const bottom = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottom.current?.scrollIntoView({ block: "end" });
  }, [messages, busy]);

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  useEffect(() => () => abort.current?.abort(), []);

  async function ask(question: string) {
    const text = question.trim();
    if (!text || busy) return;
    setError(null);
    setDraft("");

    const history: Message[] = [...messages, { role: "user", content: text }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setBusy(true);

    const controller = new AbortController();
    abort.current = controller;

    try {
      const response = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseToken, lessonToken, messages: history }),
        signal: controller.signal,
      });

      if (!response.ok || !response.body) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error ?? "Não deu para falar com o tutor agora.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let answer = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        setMessages([...history, { role: "assistant", content: answer }]);
      }
      answer += decoder.decode();
      setMessages([...history, { role: "assistant", content: answer.trim() || "…" }]);
    } catch (cause) {
      if (controller.signal.aborted) return;
      // devolve a pergunta para a caixa, para não perder o que foi escrito
      setMessages(messages);
      setDraft(text);
      setError(cause instanceof Error ? cause.message : "Algo deu errado.");
    } finally {
      if (abort.current === controller) abort.current = null;
      setBusy(false);
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    void ask(draft);
  }

  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      void ask(draft);
    }
  }

  function stop() {
    abort.current?.abort();
    setBusy(false);
  }

  return (
    <>
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="fokar-primary fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] right-4 z-40 inline-flex h-12 items-center gap-2 rounded-full bg-brand-600 px-5 text-sm font-semibold text-white shadow-lg transition hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 md:bottom-6 md:right-6"
        >
          <span aria-hidden>?</span>
          Tirar dúvida
        </button>
      ) : null}

      {open ? (
        <div
          role="dialog"
          aria-label="Tutor da aula"
          className="fixed inset-x-0 bottom-0 z-50 flex h-[min(80dvh,640px)] flex-col rounded-t-2xl bg-surface shadow-2xl ring-1 ring-ink-200 md:inset-x-auto md:bottom-6 md:right-6 md:h-[min(75dvh,620px)] md:w-[420px] md:rounded-2xl"
        >
          <header className="flex items-start justify-between gap-3 border-b border-ink-200/80 px-4 py-3">
            <div className="min-w-0">
              <h2 className="text-sm font-semibold text-ink-900">Tutor da aula</h2>
              <p className="truncate text-xs text-ink-500">{lessonTitle}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg p-1.5 text-ink-500 hover:bg-ink-100 hover:text-ink-900"
              aria-label="Fechar o tutor"
            >
              <XIcon className="size-5" />
            </button>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.length === 0 ? (
              <div className="space-y-3">
                <p className="text-sm text-ink-600">
                  Pergunte qualquer coisa sobre esta aula. O tutor conhece o conteúdo e os
                  exercícios daqui.
                </p>
                <div className="flex flex-col items-start gap-2">
                  {SUGGESTIONS.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => void ask(suggestion)}
                      className="rounded-xl bg-brand-50 px-3 py-2 text-left text-sm text-brand-800 hover:bg-brand-100"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {messages.map((message, index) => (
              <div
                key={index}
                className={cn(
                  "max-w-[90%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                  message.role === "user"
                    ? "ml-auto bg-brand-600 text-white"
                    : "bg-ink-100/70 text-ink-800",
                )}
              >
                {message.content ? (
                  <UserMathText text={message.content} />
                ) : (
                  <span className="inline-flex gap-1 py-1" aria-label="Pensando">
                    <span className="size-1.5 animate-bounce rounded-full bg-ink-400" />
                    <span className="size-1.5 animate-bounce rounded-full bg-ink-400 [animation-delay:120ms]" />
                    <span className="size-1.5 animate-bounce rounded-full bg-ink-400 [animation-delay:240ms]" />
                  </span>
                )}
              </div>
            ))}

            {error ? (
              <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
                {error}
              </p>
            ) : null}
            <div ref={bottom} />
          </div>

          <p className="px-4 pb-1.5 text-center text-[11px] text-ink-400">
            O tutor pode errar. Confira as contas com a aula.
          </p>
          <form
            onSubmit={onSubmit}
            className="flex items-end gap-2 border-t border-ink-200/80 px-3 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:pb-3"
          >
            <textarea
              ref={input}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={onKeyDown}
              maxLength={MAX_QUESTION}
              rows={2}
              placeholder="Sua dúvida… (fórmulas entre $ $)"
              className="max-h-32 min-h-11 flex-1 resize-none rounded-xl border border-ink-200 bg-surface px-3 py-2 text-sm text-ink-900 placeholder:text-ink-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30"
            />
            {busy ? (
              <Button variant="secondary" size="sm" onClick={stop}>
                Parar
              </Button>
            ) : (
              <Button type="submit" size="sm" disabled={!draft.trim()}>
                Enviar
              </Button>
            )}
          </form>
        </div>
      ) : null}
    </>
  );
}
