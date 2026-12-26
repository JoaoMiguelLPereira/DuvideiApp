"use client";

import Link from "next/link";
import { useRef, useState } from "react";

import { Avatar } from "@/components/avatar";
import { XIcon } from "@/components/ui/icons";

type Liker = {
  id: string;
  name: string;
  handle: string;
  avatarUrl: string | null;
  isMe: boolean;
};

type LikersResponse = { likers?: Liker[]; total?: number; error?: string } | null;

/** "N curtidas": abre a lista de quem curtiu a publicação. */
export function LikersButton({ postId, count }: { postId: string; count: number }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [likers, setLikers] = useState<Liker[] | null>(null);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const titleId = `curtidas-${postId}`;

  async function open() {
    dialog.current?.showModal();
    setError(null);
    setLikers(null);
    try {
      const response = await fetch(`/api/feed/${encodeURIComponent(postId)}/like`, {
        cache: "no-store",
      });
      const data = (await response.json().catch(() => null)) as LikersResponse;
      if (!response.ok || !data?.likers) {
        setError(data?.error ?? "Não foi possível carregar as curtidas.");
        return;
      }
      setLikers(data.likers);
      setTotal(data.total ?? data.likers.length);
    } catch {
      setError("Sem conexão. Tente de novo.");
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => void open()}
        className="rounded-lg px-1.5 text-sm font-semibold text-ink-700 hover:text-ink-900 hover:underline"
      >
        {count} {count === 1 ? "curtida" : "curtidas"}
      </button>

      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-2xl bg-surface p-0 text-left text-ink-900 shadow-xl ring-1 ring-ink-200 backdrop:bg-black/50"
        onClick={(event) => {
          // tocar fora da caixa fecha
          if (event.target === dialog.current) dialog.current?.close();
        }}
      >
        <div className="flex items-center justify-between gap-3 border-b border-ink-100 px-5 py-4">
          <h2 id={titleId} className="text-base font-semibold">
            Curtidas{likers ? ` (${total})` : ""}
          </h2>
          <button
            type="button"
            aria-label="Fechar"
            onClick={() => dialog.current?.close()}
            className="-m-1 grid size-8 place-items-center rounded-lg text-ink-400 hover:bg-ink-100 hover:text-ink-900"
          >
            <XIcon className="size-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto px-5 py-3">
          {error ? (
            <p className="py-4 text-sm text-ink-500">
              {error}{" "}
              <button
                type="button"
                className="font-medium text-link-700 hover:underline"
                onClick={() => void open()}
              >
                Tentar de novo
              </button>
            </p>
          ) : likers === null ? (
            <p className="py-4 text-sm text-ink-400">Carregando...</p>
          ) : likers.length === 0 ? (
            <p className="py-4 text-sm text-ink-500">Ninguém curtiu ainda.</p>
          ) : (
            <ul className="divide-y divide-ink-100">
              {likers.map((liker) => (
                <li key={liker.id}>
                  <Link
                    href={`/u/${liker.handle}`}
                    className="flex items-center gap-3 py-2.5 hover:opacity-80"
                  >
                    <Avatar
                      src={liker.avatarUrl}
                      name={liker.name}
                      className="size-10 rounded-xl text-sm"
                    />
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold text-ink-900">
                        {liker.isMe ? "Você" : liker.name}
                      </span>
                      <span className="block truncate text-xs text-ink-500">
                        @{liker.handle}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          {likers && total > likers.length ? (
            <p className="py-2 text-xs text-ink-400">
              Mostrando as {likers.length} curtidas mais recentes.
            </p>
          ) : null}
        </div>
      </dialog>
    </>
  );
}
