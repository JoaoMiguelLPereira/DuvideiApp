"use client";

import {
  Children,
  Fragment,
  isValidElement,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";

import { normalizeSearch, searchLabels } from "@respondeaki/core/engineering";

import { cn } from "@/lib/utils";
import { PlusIcon } from "@/components/ui/icons";

/** Mesmo formato do evento do <select>: quem usa só lê `event.target.value`. */
export type SelectChangeEvent = {
  target: { value: string };
  currentTarget: { value: string };
};

/** Linha extra no fim da lista (ex.: "+ Adicionar matéria"). */
export type SelectAction = {
  /** Recebe o texto digitado na busca. */
  label: (query: string) => string;
  onSelect: (query: string) => void;
};

type ParsedOption = {
  value: string;
  label: string;
  disabled: boolean;
  group?: string;
  search: string;
};

type Row =
  | { kind: "group"; label: string }
  | { kind: "option"; option: ParsedOption; index: number }
  | { kind: "action"; index: number };

/** A partir daqui a lista ganha um campo de busca. */
const SEARCH_THRESHOLD = 8;

const fieldBase =
  "w-full rounded-xl border border-ink-200 bg-surface px-3 text-base sm:text-sm text-ink-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100 disabled:bg-ink-50 disabled:text-ink-500";

function textOf(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return textOf(node.props.children);
  }
  return "";
}

/** Lê os <option>/<optgroup> filhos, para servir de troca direta do <select>. */
function parseOptions(children: ReactNode, group?: string): ParsedOption[] {
  const result: ParsedOption[] = [];

  Children.forEach(children, (child) => {
    if (!isValidElement<Record<string, unknown>>(child)) return;
    const props = child.props;

    if (child.type === Fragment) {
      result.push(...parseOptions(props.children as ReactNode, group));
    } else if (child.type === "optgroup") {
      result.push(
        ...parseOptions(props.children as ReactNode, String(props.label ?? "")),
      );
    } else if (child.type === "option") {
      const label = textOf(props.children as ReactNode).trim();
      result.push({
        value: String(props.value ?? label),
        label,
        disabled: Boolean(props.disabled),
        group,
        search: normalizeSearch(label),
      });
    }
  });

  return result;
}

type Placement = { style: CSSProperties; up: boolean };

function computePlacement(trigger: HTMLElement): Placement {
  const rect = trigger.getBoundingClientRect();
  const margin = 8;
  const gap = 6;
  const below = window.innerHeight - rect.bottom - margin - gap;
  const above = rect.top - margin - gap;
  const up = below < 240 && above > below;
  const room = up ? above : below;
  const left = Math.max(margin, Math.min(rect.left, window.innerWidth - margin - rect.width));

  return {
    up,
    style: {
      left,
      minWidth: rect.width,
      maxWidth: window.innerWidth - left - margin,
      maxHeight: Math.max(160, Math.min(380, room)),
      ...(up
        ? { bottom: window.innerHeight - rect.top + gap }
        : { top: rect.bottom + gap }),
    },
  };
}

export type SelectProps = {
  id?: string;
  name?: string;
  value?: string | number;
  defaultValue?: string | number;
  onChange?: (event: SelectChangeEvent) => void;
  disabled?: boolean;
  /** Aceito para manter a mesma assinatura do <select>; sempre há um valor. */
  required?: boolean;
  className?: string;
  "aria-label"?: string;
  /** Força (ou desliga) a busca; por padrão aparece em listas longas. */
  searchable?: boolean;
  action?: SelectAction;
  children: ReactNode;
};

/**
 * Seletor com o visual do app, no lugar do <select> nativo: lista estilizada,
 * marca na opção escolhida, grupos, busca em listas longas e teclado completo.
 * Recebe os mesmos <option>/<optgroup> de filhos.
 */
export function Select({
  id,
  name,
  value: controlled,
  defaultValue,
  onChange,
  disabled,
  className,
  "aria-label": ariaLabel,
  searchable,
  action,
  children,
}: SelectProps) {
  const listId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const typeahead = useRef({ text: "", at: 0 });

  const [uncontrolled, setUncontrolled] = useState(String(defaultValue ?? ""));
  const value = controlled !== undefined ? String(controlled) : uncontrolled;

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [highlighted, setHighlighted] = useState(-1);
  const [placement, setPlacement] = useState<Placement | null>(null);

  const options = useMemo(() => parseOptions(children), [children]);
  const withSearch = searchable ?? options.length > SEARCH_THRESHOLD;
  const selected =
    options.find((option) => option.value === value) ??
    (controlled === undefined && !uncontrolled ? options[0] : undefined);

  // Na busca a lista vira uma só, ordenada por relevância; sem busca, mantém os grupos.
  const rows = useMemo<Row[]>(() => {
    const list = query.trim() ? searchLabels(options, query) : options;
    const result: Row[] = [];
    let lastGroup: string | undefined;
    let index = 0;

    for (const option of list) {
      if (!query.trim() && option.group && option.group !== lastGroup) {
        result.push({ kind: "group", label: option.group });
      }
      lastGroup = option.group;
      result.push({ kind: "option", option, index: index++ });
    }
    if (action) result.push({ kind: "action", index });

    return result;
  }, [options, query, action]);

  const items = useMemo(
    () => rows.filter((row) => row.kind !== "group"),
    [rows],
  );

  const isEnabled = useCallback(
    (index: number) => {
      const row = items[index];
      return row ? row.kind === "action" || !row.option.disabled : false;
    },
    [items],
  );

  function step(from: number, delta: 1 | -1) {
    for (let index = from + delta; index >= 0 && index < items.length; index += delta) {
      if (isEnabled(index)) return index;
    }
    return from;
  }

  function openList(initialQuery = "") {
    if (disabled) return;
    const trigger = triggerRef.current;
    if (!trigger) return;

    setPlacement(computePlacement(trigger));
    setQuery(initialQuery);
    const current = initialQuery
      ? -1
      : options.findIndex((option) => option.value === selected?.value);
    setHighlighted(current >= 0 ? current : initialQuery ? 0 : step(-1, 1));
    setOpen(true);
  }

  function close(refocus = true) {
    setOpen(false);
    setQuery("");
    if (refocus) triggerRef.current?.focus({ preventScroll: true });
  }

  function commit(index: number) {
    const row = items[index];
    if (!row || !isEnabled(index)) return;

    if (row.kind === "action") {
      const typed = query.trim();
      close();
      action?.onSelect(typed);
      return;
    }

    const next = row.option.value;
    close();
    if (next === value) return;
    if (controlled === undefined) setUncontrolled(next);
    onChange?.({ target: { value: next }, currentTarget: { value: next } });
  }

  // foco: na busca (se houver e não for toque, que abriria o teclado) ou na lista
  useEffect(() => {
    if (!open) return;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (withSearch && !coarse) searchRef.current?.focus({ preventScroll: true });
    else listRef.current?.focus({ preventScroll: true });
  }, [open, withSearch]);

  // acompanha o campo ao rolar/redimensionar; fecha ao clicar fora
  useEffect(() => {
    if (!open) return;

    function reposition() {
      if (triggerRef.current) setPlacement(computePlacement(triggerRef.current));
    }
    function handlePointerDown(event: PointerEvent) {
      const target = event.target as Node;
      if (popoverRef.current?.contains(target)) return;
      if (triggerRef.current?.contains(target)) return;
      close(false);
    }

    window.addEventListener("resize", reposition);
    window.addEventListener("scroll", reposition, true);
    window.addEventListener("pointerdown", handlePointerDown, true);
    return () => {
      window.removeEventListener("resize", reposition);
      window.removeEventListener("scroll", reposition, true);
      window.removeEventListener("pointerdown", handlePointerDown, true);
    };
  }, [open]);

  // mantém a opção destacada visível
  useLayoutEffect(() => {
    if (!open || highlighted < 0) return;
    const element = document.getElementById(`${listId}-${highlighted}`);
    element?.scrollIntoView({ block: "nearest" });
  }, [open, highlighted, listId]);

  function handleTriggerKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (open) return;
    if (["ArrowDown", "ArrowUp", "Enter", " "].includes(event.key)) {
      event.preventDefault();
      openList();
    } else if (withSearch && event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      // começar a digitar já abre a busca com a letra
      event.preventDefault();
      openList(event.key);
    }
  }

  function handleListKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        setHighlighted((current) => step(current, 1));
        return;
      case "ArrowUp":
        event.preventDefault();
        setHighlighted((current) => step(current, -1));
        return;
      case "Home":
        event.preventDefault();
        setHighlighted(step(-1, 1));
        return;
      case "End":
        event.preventDefault();
        setHighlighted(step(items.length, -1));
        return;
      case "Enter":
        event.preventDefault(); // não envia o formulário em volta
        commit(highlighted);
        return;
      case "Escape":
        event.preventDefault();
        event.stopPropagation();
        close();
        return;
      case "Tab":
        close(false);
        return;
    }

    // sem busca: digitar pula para a opção que começa com as letras
    if (!withSearch && event.key.length === 1 && !event.ctrlKey && !event.metaKey) {
      if (event.key === " ") {
        event.preventDefault();
        commit(highlighted);
        return;
      }
      const now = Date.now();
      const buffer = now - typeahead.current.at < 600 ? typeahead.current.text : "";
      const text = normalizeSearch(buffer + event.key);
      typeahead.current = { text: buffer + event.key, at: now };
      const match = items.findIndex(
        (row) => row.kind === "option" && !row.option.disabled && row.option.search.startsWith(text),
      );
      if (match >= 0) setHighlighted(match);
    }
  }

  const empty = value === "" || !selected;
  const noResults = !items.some((row) => row.kind === "option");

  return (
    <>
      <button
        ref={triggerRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-label={ariaLabel}
        disabled={disabled}
        title={selected?.label}
        onClick={() => (open ? close() : openList())}
        onKeyDown={handleTriggerKeyDown}
        className={cn(
          fieldBase,
          "flex h-11 items-center gap-2 text-left",
          open && "border-brand-500 ring-2 ring-brand-100",
          className,
        )}
      >
        <span className={cn("min-w-0 flex-1 truncate", empty && "opacity-70")}>
          {selected?.label ?? ""}
        </span>
        <svg
          aria-hidden
          viewBox="0 0 20 20"
          className={cn(
            "size-4 shrink-0 opacity-60 transition-transform duration-150",
            open && "rotate-180",
          )}
        >
          <path
            d="M5.5 7.5 10 12l4.5-4.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      {name ? <input type="hidden" name={name} value={selected?.value ?? value} /> : null}

      {open && placement
        ? createPortal(
            <div
              ref={popoverRef}
              // a lista é desenhada fora do pai; quem fecha painéis ao clicar fora
              // usa essa marca para não tratar a escolha de uma opção como clique fora
              data-select-popover=""
              onKeyDown={handleListKeyDown}
              style={placement.style}
              className={cn(
                "fokar-pop fixed z-[100] flex flex-col overflow-hidden rounded-2xl bg-surface text-ink-900 shadow-xl ring-1 ring-ink-200/85",
                placement.up ? "origin-bottom" : "origin-top",
              )}
            >
              {withSearch ? (
                <div className="border-b border-ink-100 p-1.5">
                  <div className="relative">
                    <svg
                      aria-hidden
                      viewBox="0 0 20 20"
                      className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-ink-400"
                    >
                      <circle cx="9" cy="9" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                      <path d="m13.2 13.2 3.3 3.3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                    <input
                      ref={searchRef}
                      type="text"
                      role="searchbox"
                      aria-label="Buscar"
                      aria-controls={listId}
                      aria-activedescendant={
                        highlighted >= 0 ? `${listId}-${highlighted}` : undefined
                      }
                      autoComplete="off"
                      placeholder="Buscar..."
                      value={query}
                      onChange={(event) => {
                        setQuery(event.target.value);
                        setHighlighted(0);
                      }}
                      className="h-9 w-full rounded-lg bg-ink-50 pl-8 pr-2 text-base text-ink-900 placeholder:text-ink-400 focus:outline-none focus:ring-2 focus:ring-brand-100 sm:text-sm"
                    />
                  </div>
                </div>
              ) : null}

              <div
                ref={listRef}
                id={listId}
                role="listbox"
                tabIndex={-1}
                aria-label={ariaLabel}
                aria-activedescendant={
                  highlighted >= 0 ? `${listId}-${highlighted}` : undefined
                }
                className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-1.5 [scrollbar-width:thin] focus:outline-none"
              >
                {noResults ? (
                  <p className="px-2.5 py-3 text-sm text-ink-500">Nada encontrado.</p>
                ) : null}
                {rows.map((row) => {
                  if (row.kind === "group") {
                    return (
                      <div
                        key={`group-${row.label}`}
                        role="presentation"
                        className="px-2.5 pb-1 pt-2.5 text-[0.7rem] font-semibold uppercase tracking-wide text-ink-400 first:pt-1"
                      >
                        {row.label}
                      </div>
                    );
                  }

                  const active = row.index === highlighted;

                  if (row.kind === "action") {
                    return (
                      <div
                        key="action"
                        id={`${listId}-${row.index}`}
                        role="option"
                        aria-selected={false}
                        onPointerDown={(event) => event.preventDefault()}
                        onClick={() => commit(row.index)}
                        onPointerMove={() => setHighlighted(row.index)}
                        className={cn(
                          "mt-1 flex cursor-pointer items-center gap-2 rounded-xl border-t border-ink-100 px-2.5 py-2 text-sm font-medium text-link-700",
                          active && "bg-brand-50",
                        )}
                      >
                        <PlusIcon className="size-4 shrink-0" />
                        <span className="truncate">{action?.label(query.trim())}</span>
                      </div>
                    );
                  }

                  const { option } = row;
                  const isSelected = option.value === selected?.value;

                  return (
                    <div
                      key={`${option.group ?? ""}-${option.value}`}
                      id={`${listId}-${row.index}`}
                      role="option"
                      aria-selected={isSelected}
                      aria-disabled={option.disabled || undefined}
                      onPointerDown={(event) => event.preventDefault()}
                      onClick={() => commit(row.index)}
                      onPointerMove={() => {
                        if (!option.disabled) setHighlighted(row.index);
                      }}
                      className={cn(
                        "flex items-center gap-2 rounded-xl px-2.5 py-2 text-sm text-ink-800",
                        option.disabled
                          ? "cursor-not-allowed opacity-50"
                          : "cursor-pointer",
                        active && "bg-ink-100 text-ink-900",
                        isSelected && "font-medium text-link-700",
                        isSelected && active && "bg-brand-50",
                      )}
                    >
                      <span className="min-w-0 flex-1 truncate" title={option.label}>
                        {option.label}
                      </span>
                      <svg
                        aria-hidden
                        viewBox="0 0 20 20"
                        className={cn("size-4 shrink-0", !isSelected && "invisible")}
                      >
                        <path
                          d="m5 10.5 3.2 3.2L15 7"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  );
                })}

              </div>
            </div>,
            // dentro de um <dialog> modal a lista precisa morar nele: o modal fica
            // numa camada acima de tudo e esconderia uma lista solta no body
            triggerRef.current?.closest("dialog") ?? document.body,
          )
        : null}
    </>
  );
}
