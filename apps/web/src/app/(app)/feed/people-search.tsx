"use client";

import { useEffect, useRef, useState } from "react";

import { MIN_PEOPLE_QUERY } from "@/lib/people-search";

/** Lupa do feed: abre um campo que busca pessoas pelo nome ou pelo @. */
export function PeopleSearch() {
  const [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  if (!open) {
    return (
      <button
        type="button"
        aria-label="Buscar pessoas"
        title="Buscar pessoas"
        onClick={() => setOpen(true)}
        className="grid size-10 shrink-0 place-items-center rounded-xl text-ink-600 ring-1 ring-inset ring-ink-200 transition-colors hover:bg-ink-100 hover:text-ink-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
      >
        <SearchIcon />
      </button>
    );
  }

  return (
    <form
      method="get"
      action="/pessoas"
      role="search"
      className="flex w-full items-center gap-2 rounded-xl bg-surface px-3 ring-1 ring-inset ring-ink-200 focus-within:ring-2 focus-within:ring-brand-500 sm:w-72"
    >
      <span className="text-ink-400">
        <SearchIcon />
      </span>
      <input
        ref={input}
        type="search"
        name="q"
        required
        minLength={MIN_PEOPLE_QUERY}
        maxLength={60}
        placeholder="Buscar pessoas"
        aria-label="Buscar pessoas pelo nome ou pelo @"
        onKeyDown={(event) => {
          if (event.key === "Escape") setOpen(false);
        }}
        onBlur={(event) => {
          if (!event.currentTarget.value) setOpen(false);
        }}
        className="h-10 min-w-0 flex-1 bg-transparent text-sm text-ink-900 placeholder:text-ink-400 focus:outline-none"
      />
    </form>
  );
}

function SearchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden
    >
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </svg>
  );
}
