import Link from "next/link";

import { buttonClass } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function RateLimitNotice({
  retryAfterSeconds,
  backHref = "/aulas",
  backLabel = "Voltar para as aulas",
}: {
  retryAfterSeconds: number;
  backHref?: string;
  backLabel?: string;
}) {
  return (
    // a marca impede que o download offline guarde este aviso no lugar da aula
    <div className="mx-auto max-w-xl py-8" data-rate-limited="">
      <Card>
        <CardContent className="space-y-4 text-center">
          <h1 className="text-xl font-semibold tracking-tight text-ink-900">
            Muitas solicitações em sequência
          </h1>
          <p className="text-sm text-ink-600">
            Para proteger os materiais contra acessos automatizados, limitamos a
            frequência de abertura de páginas. Aguarde cerca de{" "}
            <strong className="font-semibold text-ink-900">
              {retryAfterSeconds}{" "}
              {retryAfterSeconds === 1 ? "segundo" : "segundos"}
            </strong>{" "}
            e tente novamente.
          </p>
          <div>
            <Link href={backHref} className={buttonClass("secondary", "sm")}>
              {backLabel}
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
