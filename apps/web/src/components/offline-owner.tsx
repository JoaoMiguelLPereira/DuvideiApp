"use client";

import { useEffect } from "react";

import { ensureOfflineOwner } from "@/lib/offline-pages";

/** Se as aulas guardadas offline forem de outra conta, apaga. */
export function OfflineOwner({ userId }: { userId: string }) {
  useEffect(() => {
    void ensureOfflineOwner(userId);
  }, [userId]);
  return null;
}
