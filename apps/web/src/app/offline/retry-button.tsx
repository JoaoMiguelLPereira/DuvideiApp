"use client";

export function RetryButton() {
  return (
    <button
      type="button"
      onClick={() => window.location.reload()}
      className="rounded-full bg-ink-900 px-5 py-2.5 text-sm font-medium text-ink-50"
    >
      Tentar de novo
    </button>
  );
}
