/** Aparece na hora do clique, enquanto a página busca os dados. */
export default function Loading() {
  return (
    <div role="status" className="animate-pulse space-y-6">
      <span className="sr-only">Carregando...</span>
      <div className="space-y-2">
        <div className="h-7 w-48 rounded-lg bg-ink-200/70" />
        <div className="h-4 w-72 max-w-full rounded-lg bg-ink-100" />
      </div>
      <div className="h-40 rounded-2xl bg-surface ring-1 ring-ink-200/70" />
      <div className="h-64 rounded-2xl bg-surface ring-1 ring-ink-200/70" />
    </div>
  );
}
