"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { hapticLight } from "@/lib/haptics";
import type { BlockedUserItem } from "@/server/blocks";

export function BlockedUsersList({ initial }: { initial: BlockedUserItem[] }) {
  const router = useRouter();
  const [items, setItems] = useState(initial);
  const [removing, setRemoving] = useState<string | null>(null);

  if (items.length === 0) {
    return (
      <p className="text-sm text-ink-500">
        Você não bloqueou nenhuma conta. Para bloquear alguém, abra o perfil da
        pessoa e toque em <strong>Bloquear</strong>.
      </p>
    );
  }

  async function unblock(handle: string) {
    setRemoving(handle);
    hapticLight();
    try {
      const response = await fetch(
        `/api/users/${encodeURIComponent(handle)}/block`,
        { method: "DELETE" },
      );
      if (!response.ok) return;
      setItems((current) => current.filter((item) => item.handle !== handle));
      router.refresh();
    } finally {
      setRemoving(null);
    }
  }

  return (
    <ul className="divide-y divide-ink-100">
      {items.map((person) => (
        <li
          key={person.id}
          className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
        >
          <div className="min-w-0">
            <Link
              href={`/u/${encodeURIComponent(person.handle)}`}
              className="text-sm font-medium text-ink-900 hover:underline"
            >
              {person.name}
            </Link>
            <p className="text-xs text-ink-500">@{person.handle}</p>
          </div>
          <Button
            type="button"
            size="sm"
            variant="secondary"
            disabled={removing === person.handle}
            onClick={() => void unblock(person.handle)}
          >
            {removing === person.handle ? "Desbloqueando…" : "Desbloquear"}
          </Button>
        </li>
      ))}
    </ul>
  );
}
