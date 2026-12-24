"use client";

import Link from "next/link";
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";

import { documentTypeLabels, type DocumentTypeValue } from "@respondeaki/core";

import { normalizeText } from "@/components/pdf-viewer/pdf";
import { cn } from "@/lib/utils";
import type { ShelfBook } from "@/server/documents";

/** Tecidos de encadernação: fundo da lombada e cor do texto sobre ele. */
const CLOTHS = [
  { bg: "#8a6a3f", fg: "#f3e6c8" },
  { bg: "#cfc7a4", fg: "#3b3524" },
  { bg: "#4b4a3a", fg: "#e9e2c6" },
  { bg: "#2f3b33", fg: "#e4dcc0" },
  { bg: "#2b3550", fg: "#e8e0c8" },
  { bg: "#444a55", fg: "#ece6d4" },
  { bg: "#8c3b2c", fg: "#f4e3c9" },
  { bg: "#a77b2c", fg: "#2c2112" },
  { bg: "#5d5a55", fg: "#f0eadb" },
  { bg: "#3a5aa8", fg: "#f1e7c9" },
  { bg: "#c97f78", fg: "#2d1715" },
  { bg: "#9aa58b", fg: "#23281d" },
] as const;

const ORNAMENTS: Record<DocumentTypeValue, string> = {
  PROVA: "✦",
  RESUMO: "❦",
  LISTA: "✿",
  GABARITO: "✺",
  APOSTILA: "❖",
  TRABALHO: "⚜",
};

/** Textura de tecido/papel (ruído SVG) aplicada por cima da cor. */
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .35 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

/** Volume: sombra nas bordas e brilho perto da dobra. */
const SPINE_SHADE =
  "linear-gradient(90deg, rgba(0,0,0,.38) 0%, rgba(255,255,255,.14) 9%, rgba(255,255,255,0) 28%, rgba(0,0,0,0) 72%, rgba(0,0,0,.28) 100%)";

const GAP = 3;
const SELECTED_MARGIN = 16;
const PAD_X = { mobile: 14, desktop: 32 };

function hash(value: string): number {
  let h = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    h ^= value.charCodeAt(index);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Cor, espessura e altura estáveis por livro (sempre iguais para o mesmo PDF). */
function bookLook(book: ShelfBook) {
  const h = hash(book.id);
  const cloth = CLOTHS[h % CLOTHS.length]!;
  const pages = book.pageCount ?? 6;
  const width = Math.round(Math.min(84, 40 + Math.sqrt(pages) * 4.5)); // base 280
  const height = 0.9 + ((h >> 8) % 11) / 100;
  return { cloth, width, height };
}

function clothStyle(color: string): CSSProperties {
  return { backgroundColor: color, backgroundImage: `${SPINE_SHADE}, ${GRAIN}` };
}

function Spine({ book }: { book: ShelfBook }) {
  const { cloth } = bookLook(book);
  return (
    <span
      className="absolute inset-0 flex flex-col items-center justify-between overflow-hidden rounded-[3px] py-[7%]"
      style={{ ...clothStyle(cloth.bg), color: cloth.fg }}
    >
      <span aria-hidden className="absolute inset-x-0 top-[4%] h-px bg-[#d9b25f]/70" />
      <span aria-hidden className="absolute inset-x-0 top-[5.2%] h-px bg-[#d9b25f]/40" />
      <span aria-hidden className="absolute inset-x-0 bottom-[4%] h-px bg-[#d9b25f]/70" />
      <span aria-hidden className="absolute inset-x-0 bottom-[5.2%] h-px bg-[#d9b25f]/40" />

      <span className="max-h-[22%] overflow-hidden font-serif text-[9px] tracking-[0.18em] whitespace-nowrap uppercase opacity-80 [writing-mode:vertical-rl] sm:text-[10px]">
        {book.subjectName}
      </span>
      <span className="max-h-[58%] overflow-hidden font-serif text-[11px] tracking-[0.06em] text-ellipsis whitespace-nowrap uppercase [writing-mode:vertical-rl] sm:text-[13px]">
        {book.title}
      </span>
      <span aria-hidden className="text-sm leading-none opacity-85 sm:text-base">
        {ORNAMENTS[book.type]}
      </span>
    </span>
  );
}

/**
 * Provas, listas e gabaritos quase nunca têm capa própria: a 1ª página é só o
 * cabeçalho da folha. Para esses tipos a capa é sempre a desenhada pelo site.
 */
const SITE_COVER_TYPES = new Set<DocumentTypeValue>(["PROVA", "LISTA", "GABARITO"]);

function Cover({ book }: { book: ShelfBook }) {
  const { cloth } = bookLook(book);
  const usePhoto = book.hasThumbnail && !SITE_COVER_TYPES.has(book.type);
  return (
    <span className="absolute inset-0 overflow-hidden rounded-r-[4px] rounded-l-[2px]">
      {usePhoto ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`/api/documents/${book.id}/thumbnail`}
          alt=""
          loading="lazy"
          className="h-full w-full bg-[#f4f1ea] object-cover object-top"
        />
      ) : (
        <span
          className="flex h-full flex-col items-center justify-between px-[11%] py-[12%] text-center"
          style={{ ...clothStyle(cloth.bg), color: cloth.fg }}
        >
          <span aria-hidden className="absolute inset-[6%] rounded-[2px] border border-[#d9b25f]/60" />
          <span className="font-serif text-[9px] tracking-[0.25em] uppercase opacity-80 sm:text-[10px]">
            {documentTypeLabels[book.type]}
          </span>
          <span className="line-clamp-5 font-serif text-base leading-tight sm:text-xl">
            {book.title}
          </span>
          <span className="flex flex-col items-center gap-1.5">
            <span aria-hidden className="text-sm leading-none opacity-80 sm:text-base">
              {ORNAMENTS[book.type]}
            </span>
            <span className="line-clamp-2 font-serif text-[9px] tracking-[0.2em] uppercase opacity-80 sm:text-[10px]">
              {book.subjectName}
            </span>
            {book.institutionName ? (
              <span className="line-clamp-1 font-serif text-[8px] tracking-[0.15em] uppercase opacity-60 sm:text-[9px]">
                {book.institutionName}
              </span>
            ) : null}
          </span>
        </span>
      )}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-[7%] bg-gradient-to-r from-black/35 via-white/10 to-transparent"
      />
    </span>
  );
}

type Filters = { text: string; subjectId: string | null; type: DocumentTypeValue | null };

function haystack(book: ShelfBook) {
  return normalizeText(
    [
      book.title,
      book.subjectName,
      book.courseName,
      book.institutionName,
      book.authorName,
      documentTypeLabels[book.type],
    ].join(" "),
  );
}

/** Estante única: todos os materiais, fluindo de prateleira em prateleira. */
export function Bookcase({ books }: { books: ShelfBook[] }) {
  const wallRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const bookRefs = useRef(new Map<string, HTMLElement>());
  const [wallWidth, setWallWidth] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [filters, setFilters] = useState<Filters>({ text: "", subjectId: null, type: null });
  const [selectedId, setSelectedId] = useState<string | null>(books[0]?.id ?? null);
  const touched = useRef(false);

  useLayoutEffect(() => {
    const element = wallRef.current;
    if (!element) return;
    const update = () => setWallWidth(element.clientWidth);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const index = useMemo(
    () => new Map(books.map((book) => [book.id, haystack(book)])),
    [books],
  );

  // cada palavra digitada precisa aparecer em algum campo: a busca afunila
  const results = useMemo(() => {
    const tokens = normalizeText(filters.text.trim()).split(" ").filter(Boolean);
    return books.filter((book) => {
      if (filters.subjectId && book.subjectId !== filters.subjectId) return false;
      if (filters.type && book.type !== filters.type) return false;
      const text = index.get(book.id) ?? "";
      return tokens.every((token) => text.includes(token));
    });
  }, [books, filters, index]);

  // sugestões para afunilar mais, tiradas do que sobrou
  const subjectChips = useMemo(() => {
    if (filters.subjectId) return [];
    const counts = new Map<string, { name: string; count: number }>();
    for (const book of results) {
      const entry = counts.get(book.subjectId) ?? { name: book.subjectName, count: 0 };
      entry.count += 1;
      counts.set(book.subjectId, entry);
    }
    if (counts.size < 2) return [];
    return [...counts.entries()]
      .sort((a, b) => b[1].count - a[1].count)
      .slice(0, 8)
      .map(([id, value]) => ({ id, ...value }));
  }, [results, filters.subjectId]);

  const typeChips = useMemo(() => {
    if (filters.type) return [];
    const counts = new Map<DocumentTypeValue, number>();
    for (const book of results) counts.set(book.type, (counts.get(book.type) ?? 0) + 1);
    if (counts.size < 2) return [];
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  }, [results, filters.type]);

  const selected =
    results.find((book) => book.id === selectedId) ?? results[0] ?? null;

  const mobile = wallWidth > 0 && wallWidth < 640;
  const bookH = mobile ? 170 : 250;
  const padX = mobile ? PAD_X.mobile : PAD_X.desktop;

  // distribui os livros nas prateleiras conforme a largura disponível
  const rows = useMemo(() => {
    if (wallWidth === 0) return [] as ShelfBook[][];
    const available = wallWidth - padX * 2;
    const list: ShelfBook[][] = [];
    let row: ShelfBook[] = [];
    let used = 0;
    for (const book of results) {
      const width =
        book.id === selected?.id
          ? bookH * 0.72 + SELECTED_MARGIN
          : (bookLook(book).width / 280) * bookH;
      const next = used + (row.length > 0 ? GAP : 0) + width;
      if (row.length > 0 && next > available) {
        list.push(row);
        row = [];
        used = width;
      } else {
        used = next;
      }
      row.push(book);
    }
    if (row.length > 0) list.push(row);
    return list;
  }, [results, wallWidth, padX, bookH, selected?.id]);

  const shelves = Math.max(rows.length, 2);

  useEffect(() => {
    if (!touched.current || !selected) return;
    bookRefs.current.get(selected.id)?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [selected]);

  function choose(id: string, focus = false) {
    touched.current = true;
    setSelectedId(id);
    if (focus) requestAnimationFrame(() => bookRefs.current.get(id)?.focus());
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!selected) return;
    const position = results.findIndex((book) => book.id === selected.id);
    const step =
      event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    const next = results[position + step];
    if (!next) return;
    event.preventDefault();
    choose(next.id, true);
  }

  function update(patch: Partial<Filters>) {
    setFilters((current) => ({ ...current, ...patch }));
  }

  function clearAll() {
    setFilters({ text: "", subjectId: null, type: null });
  }

  const activeSubject = filters.subjectId
    ? books.find((book) => book.subjectId === filters.subjectId)?.subjectName
    : null;
  const hasFilters = Boolean(filters.text.trim() || filters.subjectId || filters.type);

  return (
    <section
      aria-label="Estante de materiais"
      className="relative"
    >
      {/* luzinhas sazonais no alto da estante */}
      <div aria-hidden className="fokar-christmas-only pointer-events-none absolute inset-x-4 top-1.5 z-10 flex justify-between">
        {Array.from({ length: 22 }, (_, item) => (
          <span
            key={item}
            className={cn(
              "size-2 rounded-full shadow-[0_0_6px_currentColor]",
              ["bg-red-500 text-red-500", "bg-emerald-500 text-emerald-500", "bg-amber-300 text-amber-300"][item % 3],
            )}
          />
        ))}
      </div>
      <div aria-hidden className="fokar-newyear-only pointer-events-none absolute inset-x-4 top-1.5 z-10 flex justify-between">
        {Array.from({ length: 22 }, (_, item) => (
          <span
            key={item}
            className={cn("size-1.5 rotate-45 shadow-[0_0_6px_#fcd34d]", item % 2 === 0 ? "bg-amber-300" : "bg-yellow-100")}
          />
        ))}
      </div>

      {/* destaque do livro escolhido + busca */}
      <div className="px-4 pt-6 sm:px-8 sm:pt-8">
        <div className="flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-[11px] text-[#5b5650] dark:text-[#a8a097]">
              {selected
                ? `${selected.subjectName} · ${selected.courseName} · ${selected.institutionName}`
                : "Estante"}
            </p>
            <p
              aria-live="polite"
              className="mt-1.5 line-clamp-2 min-h-[2.3em] font-serif text-2xl leading-[1.15] text-[#1f1d1b] sm:line-clamp-1 sm:min-h-0 sm:text-4xl dark:text-[#eee8de]"
            >
              {selected ? selected.title : "Nenhum material encontrado"}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              const next = !searchOpen;
              setSearchOpen(next);
              if (next) requestAnimationFrame(() => searchRef.current?.focus());
            }}
            aria-expanded={searchOpen}
            aria-label="Pesquisar na estante"
            className={cn(
              "grid size-10 shrink-0 place-items-center rounded-full transition-colors",
              searchOpen || hasFilters
                ? "bg-[#1f1d1b] text-[#f4efe6] dark:bg-[#eee8de] dark:text-[#1f1d1b]"
                : "bg-black/5 text-[#3b3630] hover:bg-black/10 dark:bg-white/10 dark:text-[#e4ddd2] dark:hover:bg-white/15",
            )}
          >
            <svg viewBox="0 0 20 20" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <circle cx="8.5" cy="8.5" r="5.5" />
              <path d="m13 13 4 4" />
            </svg>
          </button>
        </div>

        {selected ? (
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5b5650] dark:text-[#a8a097]">
            <span>{documentTypeLabels[selected.type]}</span>
            {selected.pageCount ? <span>{selected.pageCount} págs</span> : null}
            <span>por {selected.authorName}</span>
            {selected.likesCount ? <span>❤ {selected.likesCount}</span> : null}
            {selected.status !== "APPROVED" ? (
              <span className="font-medium text-amber-700 dark:text-amber-400">Em análise</span>
            ) : null}
            <Link
              href={`/biblioteca/${selected.id}`}
              prefetch={false}
              className="ml-auto rounded-full bg-[#1f1d1b] px-3.5 py-1.5 text-xs font-medium text-[#f4efe6] transition-colors hover:bg-black dark:bg-[#eee8de] dark:text-[#1f1d1b] dark:hover:bg-white"
            >
              Abrir material
            </Link>
          </div>
        ) : null}

        {searchOpen || hasFilters ? (
          <div className="mt-4 rounded-xl bg-white/55 p-3 shadow-[inset_0_0_0_1px_rgba(0,0,0,.06)] backdrop-blur dark:bg-black/25 dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,.06)]">
            <div className="flex items-center gap-2">
              <input
                ref={searchRef}
                type="search"
                value={filters.text}
                onChange={(event) => update({ text: event.target.value })}
                onKeyDown={(event) => {
                  if (event.key === "Escape") {
                    if (filters.text) update({ text: "" });
                    else setSearchOpen(false);
                  }
                }}
                placeholder="Título, matéria, faculdade, autor, tipo…"
                aria-label="Pesquisar materiais"
                className="h-9 min-w-0 flex-1 rounded-lg border border-black/10 bg-white/80 px-3 text-sm text-[#1f1d1b] placeholder:text-[#8a847b] dark:border-white/10 dark:bg-black/30 dark:text-[#eee8de] dark:placeholder:text-[#8f877c]"
              />
              <span className="shrink-0 text-xs text-[#5b5650] tabular-nums dark:text-[#a8a097]">
                {results.length} de {books.length}
              </span>
            </div>

            {activeSubject || filters.type ? (
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {activeSubject ? (
                  <FilterPill label={activeSubject} onRemove={() => update({ subjectId: null })} />
                ) : null}
                {filters.type ? (
                  <FilterPill
                    label={documentTypeLabels[filters.type]}
                    onRemove={() => update({ type: null })}
                  />
                ) : null}
                <button
                  type="button"
                  onClick={clearAll}
                  className="px-1 text-xs font-medium text-[#5b5650] underline-offset-2 hover:underline dark:text-[#a8a097]"
                >
                  Limpar tudo
                </button>
              </div>
            ) : null}

            {subjectChips.length > 0 || typeChips.length > 0 ? (
              <div className="mt-2.5 space-y-1.5">
                {subjectChips.length > 0 ? (
                  <ChipRow label="Matéria">
                    {subjectChips.map((chip) => (
                      <Chip key={chip.id} onClick={() => update({ subjectId: chip.id })}>
                        {chip.name} <span className="opacity-60">{chip.count}</span>
                      </Chip>
                    ))}
                  </ChipRow>
                ) : null}
                {typeChips.length > 0 ? (
                  <ChipRow label="Tipo">
                    {typeChips.map(([type, count]) => (
                      <Chip key={type} onClick={() => update({ type })}>
                        {documentTypeLabels[type]} <span className="opacity-60">{count}</span>
                      </Chip>
                    ))}
                  </ChipRow>
                ) : null}
              </div>
            ) : null}
          </div>
        ) : null}
      </div>

      {/* prateleiras */}
      <div ref={wallRef} onKeyDown={handleKeyDown} className="mt-4 pb-6">
        {wallWidth > 0 && results.length === 0 ? (
          <div className="px-4 pb-2 text-center text-sm text-[#5b5650] dark:text-[#a8a097]">
            Nenhum material com esses filtros.{" "}
            <button type="button" onClick={clearAll} className="font-medium underline underline-offset-2">
              Limpar filtros
            </button>
          </div>
        ) : null}
        {wallWidth > 0
          ? Array.from({ length: shelves }, (_, rowIndex) => {
              const row = rows[rowIndex] ?? [];
              return (
                <div key={rowIndex} className="mt-6 first:mt-0">
                  <div
                    role="group"
                    aria-label={`Prateleira ${rowIndex + 1}`}
                    className="flex items-end gap-[3px] pt-5"
                    style={{ height: bookH + 20, paddingInline: padX }}
                  >
                    {row.map((book) => {
                      const look = bookLook(book);
                      const isSelected = book.id === selected?.id;
                      const style: CSSProperties = {
                        width: isSelected ? bookH * 0.72 : (look.width / 280) * bookH,
                        height: isSelected ? bookH : bookH * look.height,
                      };
                      const className = cn(
                        "group relative shrink-0 outline-none transition-[width,height,transform,box-shadow] duration-300 ease-out motion-reduce:transition-none",
                        "focus-visible:ring-2 focus-visible:ring-[#d9b25f] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent",
                        isSelected
                          ? "z-10 mx-2 shadow-[6px_10px_22px_rgba(0,0,0,.45)]"
                          : "shadow-[2px_0_4px_rgba(0,0,0,.35)] hover:-translate-y-1.5",
                      );
                      const ref = (node: HTMLElement | null) => {
                        if (node) bookRefs.current.set(book.id, node);
                        else bookRefs.current.delete(book.id);
                      };

                      return isSelected ? (
                        <Link
                          key={book.id}
                          ref={ref}
                          href={`/biblioteca/${book.id}`}
                          prefetch={false}
                          aria-label={`Abrir ${book.title}`}
                          style={style}
                          className={className}
                        >
                          <Cover book={book} />
                        </Link>
                      ) : (
                        <button
                          key={book.id}
                          ref={ref}
                          type="button"
                          title={`${book.title} · ${book.subjectName}`}
                          aria-label={`${book.title} — ${documentTypeLabels[book.type]}, ${book.subjectName}`}
                          onClick={() => choose(book.id)}
                          style={style}
                          className={className}
                        >
                          <Spine book={book} />
                        </button>
                      );
                    })}
                  </div>
                  <div aria-hidden className="h-3 bg-gradient-to-b from-[#e4e2df] to-[#c4c1bc] dark:from-[#4a4642] dark:to-[#3a3733]" />
                  <div aria-hidden className="h-7 bg-gradient-to-b from-[#c9c6c1] to-[#a9a59f] shadow-[0_8px_14px_-6px_rgba(0,0,0,.4)] dark:from-[#3a3733] dark:to-[#2a2825]" />
                </div>
              );
            })
          : null}

      </div>
    </section>
  );
}

function ChipRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2">
      <span className="w-14 shrink-0 text-[11px] text-[#7a746b] dark:text-[#8f877c]">{label}</span>
      <div className="-my-1 flex min-w-0 flex-1 gap-1.5 overflow-x-auto py-1 [scrollbar-width:none]">
        {children}
      </div>
    </div>
  );
}

function Chip({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="shrink-0 rounded-full bg-black/[.06] px-2.5 py-1 text-xs text-[#2f2b26] transition-colors hover:bg-black/[.12] dark:bg-white/10 dark:text-[#e4ddd2] dark:hover:bg-white/15"
    >
      {children}
    </button>
  );
}

function FilterPill({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#1f1d1b] py-1 pr-1 pl-2.5 text-xs text-[#f4efe6] dark:bg-[#eee8de] dark:text-[#1f1d1b]">
      {label}
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remover filtro ${label}`}
        className="grid size-4 place-items-center rounded-full hover:bg-white/20 dark:hover:bg-black/10"
      >
        ×
      </button>
    </span>
  );
}
