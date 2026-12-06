"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { feedbackCategoryLabels, type FeedbackCategoryValue } from "@respondeaki/core";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { sendJson } from "@/lib/send-json";
import { cn, formatDateTime } from "@/lib/utils";
import type { FeedbackEntry } from "@/server/feedback";

export function FeedbackList({ items }: { items: FeedbackEntry[] }) {
  const router = useRouter();
  const [pending, setPending] = useState<string | null>(null);

  async function toggle(item: FeedbackEntry) {
    setPending(item.id);
    try {
      await sendJson(`/api/admin/feedback/${item.id}`, "PATCH", { resolved: !item.resolved });
      router.refresh();
    } finally {
      setPending(null);
    }
  }

  if (items.length === 0) {
    return <p className="text-sm text-ink-500">Nenhuma avaliação ainda.</p>;
  }

  return (
    <ul className="divide-y divide-ink-100">
      {items.map((item) => (
        <li key={item.id} className={cn("py-3", item.resolved && "opacity-60")}>
          <div className="flex flex-wrap items-center gap-2 text-xs text-ink-500">
            <span className="text-amber-500" aria-label={`${item.rating} de 5`}>
              {"★".repeat(item.rating)}
              <span className="text-ink-200">{"★".repeat(5 - item.rating)}</span>
            </span>
            <Badge>{feedbackCategoryLabels[item.category as FeedbackCategoryValue] ?? item.category}</Badge>
            <span>
              {item.user.name} (@{item.user.handle}) · {formatDateTime(item.createdAt)}
              {item.page ? ` · em ${item.page}` : ""}
            </span>
            {item.resolved ? <Badge variant="success">resolvida</Badge> : null}
          </div>
          <p className="mt-1.5 whitespace-pre-wrap text-sm text-ink-800">{item.message}</p>
          <Button size="xs" variant="ghost" className="-ml-2 mt-1" disabled={pending === item.id} onClick={() => void toggle(item)}>
            {item.resolved ? "Reabrir" : "Marcar como resolvida"}
          </Button>
        </li>
      ))}
    </ul>
  );
}
