"use client";

import { useId, useMemo, useRef, useState, type KeyboardEvent } from "react";

import { normalizeSearch, searchLabels } from "@respondeaki/core/engineering";

import { Input } from "@/components/ui/form";
import { cn } from "@/lib/utils";
import { XIcon } from "@/components/ui/icons";

export type ComboboxOption = { value: string; label: string };

/** Cabe a lista de cursos inteira; nas faculdades, o resto aparece ao digitar. */
const MAX_VISIBLE = 200;

/** Campo de escolha com busca, para listas longas. */
export function Combobox({
  id,
  options,
  value,
  fallbackLabel = "",
  onChange,
  placeholder,
  disabled,
}: {
  id: string;
  options: readonly ComboboxOption[];
  value: string;
  /** Texto quando o valor atual não está na lista. */
  fallbackLabel?: string;
  onChange: (value: string) => void;
  placeholder: string;
  disabled?: boolean;
}) {
  const listId = useId();
  const listRef = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [highlighted, setHighlighted] = useState(0);

  const indexed = useMemo(
    () =>
      options.map((option) => ({
        ...option,
        search: normalizeSearch(option.label),
      })),
    [options],
  );
  const matches = useMemo(
    () => (open ? searchLabels(indexed, query) : []),
    [open, indexed, query],
  );
  const visible = matches.slice(0, MAX_VISIBLE);
  const selectedLabel = value
    ? (options.find((option) => option.value === value)?.label ?? fallbackLabel)
    : "";

  function openList() {
    if (disabled || open) return;
    setQuery("");
    setHighlighted(0);
    setOpen(true);
  }

  function close() {
    setOpen(false);
    setQuery("");
  }

  function choose(next: string) {
    onChange(next);
    close();
  }

  function move(next: number) {
    const index = Math.max(0, Math.min(visible.length - 1, next));
    setHighlighted(index);
    listRef.current?.children[index]?.scrollIntoView({ block: "nearest" });
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) openList();
      else move(highlighted + (event.key === "ArrowDown" ? 1 : -1));
    } else if (event.key === "Enter" && open) {
      event.preventDefault(); // escolhe em vez de enviar o formulário
      const option = visible[highlighted];
      if (option) choose(option.value);
    } else if (event.key === "Escape" && open) {
      event.preventDefault();
      close();
    }
  }

  return (
    <div className="relative">
      <Input
        id={id}
        role="combobox"
        aria-expanded={open}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={
          open && visible[highlighted] ? `${listId}-${highlighted}` : undefined
        }
        autoComplete="off"
        disabled={disabled}
        placeholder={open ? selectedLabel || "Digite para buscar" : placeholder}
        value={open ? query : selectedLabel}
        title={selectedLabel || undefined}
        onFocus={openList}
        onClick={openList}
        onBlur={close}
        onChange={(event) => {
          setOpen(true);
          setQuery(event.target.value);
          setHighlighted(0);
          listRef.current?.scrollTo({ top: 0 });
        }}
        onKeyDown={handleKeyDown}
        className={value ? "truncate pr-10" : "truncate"}
      />

      {value && !disabled ? (
        <button
          type="button"
          aria-label="Limpar"
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => choose("")}
          className="absolute right-1 top-1 grid size-9 place-items-center rounded-lg text-ink-400 hover:bg-ink-100 hover:text-ink-900"
        >
          <XIcon className="size-4" />
        </button>
      ) : null}

      {open ? (
        <div className="absolute z-10 mt-1 w-full overflow-hidden rounded-xl border border-ink-200 bg-surface shadow-lg">
          <ul
            ref={listRef}
            id={listId}
            role="listbox"
            className="max-h-64 overflow-y-auto py-1"
          >
            {visible.map((option, index) => (
              <li
                key={option.value}
                id={`${listId}-${index}`}
                role="option"
                aria-selected={option.value === value}
                // mousedown antes do blur: senão a lista fecha sem escolher
                onMouseDown={(event) => {
                  event.preventDefault();
                  choose(option.value);
                }}
                onMouseEnter={() => setHighlighted(index)}
                className={cn(
                  "cursor-pointer px-3 py-2 text-sm text-ink-800",
                  index === highlighted && "bg-brand-50 text-link-800",
                  option.value === value && "font-medium",
                )}
              >
                {option.label}
              </li>
            ))}
          </ul>
          {matches.length === 0 ? (
            <p className="px-3 pb-3 text-sm text-ink-500">
              Nada encontrado.
            </p>
          ) : matches.length > MAX_VISIBLE ? (
            <p className="border-t border-ink-100 px-3 py-2 text-xs text-ink-400">
              Mais {matches.length - MAX_VISIBLE} — digite para filtrar.
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
