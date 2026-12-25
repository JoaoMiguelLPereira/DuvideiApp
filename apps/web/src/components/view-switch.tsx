import Link from "next/link";

import { Card, CardContent } from "@/components/ui/card";

const VIEWS = {
  "3d": {
    href: "/biblioteca/estante",
    title: "Visualização 3D",
    text: "Veja os materiais como livros numa estante, com capa e busca.",
    icon: (
      // lombadas de livros
      <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h3v16H4zM9 4h3v16H9z" />
        <path d="m14.5 5.2 2.9-.8 3.6 14.6-2.9.8z" />
      </svg>
    ),
  },
  "2d": {
    href: "/biblioteca",
    title: "Visualização 2D",
    text: "Volte para a lista com filtros por tipo e busca por título.",
    icon: (
      // grade de cartões
      <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinejoin="round">
        <rect x="4" y="4" width="7" height="7" rx="1.5" />
        <rect x="13" y="4" width="7" height="7" rx="1.5" />
        <rect x="4" y="13" width="7" height="7" rx="1.5" />
        <rect x="13" y="13" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
} as const;

/** Troca entre a lista de materiais (2D) e a estante (3D). */
export function ViewSwitch({ to }: { to: keyof typeof VIEWS }) {
  const view = VIEWS[to];
  return (
    <Link href={view.href} prefetch={false} className="block">
      <Card className="transition-shadow hover:shadow-md">
        <CardContent className="flex items-center gap-4">
          <span
            aria-hidden
            className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-600 text-white"
          >
            {view.icon}
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="text-base font-semibold text-ink-900">{view.title}</h2>
            <p className="text-sm text-ink-500">{view.text}</p>
          </div>
          <span aria-hidden className="text-ink-400">
            →
          </span>
        </CardContent>
      </Card>
    </Link>
  );
}
