import { Suspense } from "react";

import { FloatingTimer } from "@/components/floating-timer";
import { getActiveTimer } from "@/server/study";

/**
 * Fica nos layouts, fora da página, para o cronômetro não sumir na troca. Não
 * segura o resto da tela enquanto consulta o banco.
 */
export function ActiveTimer({ userId }: { userId: string }) {
  return (
    <Suspense fallback={null}>
      <Loader userId={userId} />
    </Suspense>
  );
}

async function Loader({ userId }: { userId: string }) {
  const timer = await getActiveTimer(userId);
  return (
    <FloatingTimer
      active={timer?.session ?? null}
      subjectName={timer?.subjectName ?? null}
    />
  );
}
