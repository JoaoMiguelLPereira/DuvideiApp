"use client";

import { useState, type FormEvent } from "react";

import type { PremiumPlanValue } from "@respondeaki/core";

import { Alert } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FieldHint, Input, Label } from "@/components/ui/form";
import { messageOf, sendJson } from "@/lib/send-json";
import { cn } from "@/lib/utils";

export type PlanCard = {
  plan: PremiumPlanValue;
  title: string;
  price: string;
  /** "/mês" na mensal; vazio nos pagamentos únicos */
  priceSuffix: string;
  detail: string;
  highlight: string | null;
  /** motivo para não poder escolher (ex.: assinatura mensal já ativa) */
  disabledReason: string | null;
};

/** Formata enquanto digita: 000.000.000-00 ou 00.000.000/0000-00. */
function maskCpfCnpj(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 14);
  if (digits.length <= 11) {
    return digits
      .replace(/^(\d{3})(\d)/, "$1.$2")
      .replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3")
      .replace(/\.(\d{3})(\d{1,2})$/, ".$1-$2");
  }
  return digits
    .replace(/^(\d{2})(\d)/, "$1.$2")
    .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1/$2")
    .replace(/(\d{4})(\d{1,2})$/, "$1-$2");
}

export function PremiumCheckout({
  plans,
  defaultPlan,
  renew,
}: {
  plans: PlanCard[];
  defaultPlan: PremiumPlanValue;
  renew: boolean;
}) {
  const [plan, setPlan] = useState<PremiumPlanValue>(defaultPlan);
  const [cpfCnpj, setCpfCnpj] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);
    setNotice(null);
    try {
      const { invoiceUrl } = await sendJson<{ invoiceUrl: string | null }>(
        "/api/premium/checkout",
        "POST",
        { plan, cpfCnpj },
      );
      if (invoiceUrl) {
        window.location.assign(invoiceUrl);
        return;
      }
      setNotice(
        "Assinatura criada! O link da primeira mensalidade chega no seu e-mail em instantes e também vai aparecer aqui.",
      );
    } catch (requestError) {
      setError(messageOf(requestError));
    }
    setPending(false);
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <fieldset>
        <legend className="sr-only">Escolha o plano</legend>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((card) => {
            const selected = plan === card.plan;
            const disabled = card.disabledReason !== null;
            return (
              <label
                key={card.plan}
                className={cn(
                  "relative flex cursor-pointer flex-col rounded-2xl border p-4 transition",
                  selected
                    ? "border-amber-500 bg-amber-50/60 ring-2 ring-amber-400"
                    : "border-ink-200 hover:border-ink-300",
                  disabled && "cursor-not-allowed opacity-60",
                )}
              >
                <input
                  type="radio"
                  name="plan"
                  value={card.plan}
                  checked={selected}
                  disabled={disabled}
                  onChange={() => setPlan(card.plan)}
                  className="sr-only"
                />
                {card.highlight ? (
                  <span className="absolute -top-2.5 right-3 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-2 py-0.5 text-[11px] font-semibold text-white shadow-sm">
                    {card.highlight}
                  </span>
                ) : null}
                <span className="text-sm font-semibold text-ink-900">{card.title}</span>
                <span className="mt-2 text-2xl font-semibold tracking-tight text-ink-900">
                  {card.price}
                  {card.priceSuffix ? (
                    <span className="text-sm font-normal text-ink-500">{card.priceSuffix}</span>
                  ) : null}
                </span>
                <span className="mt-1 text-xs text-ink-500">{card.disabledReason ?? card.detail}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mx-auto max-w-sm space-y-3">
        {error ? <Alert tone="error">{error}</Alert> : null}
        {notice ? <Alert tone="success">{notice}</Alert> : null}
        <div>
          <Label htmlFor="cpfCnpj">CPF ou CNPJ de quem paga</Label>
          <Input
            id="cpfCnpj"
            inputMode="numeric"
            autoComplete="off"
            placeholder="000.000.000-00"
            value={cpfCnpj}
            onChange={(event) => setCpfCnpj(maskCpfCnpj(event.target.value))}
            required
          />
          <FieldHint>O Asaas, que processa o pagamento, exige o documento.</FieldHint>
        </div>
        <Button type="submit" className="w-full" disabled={pending}>
          {pending ? "Abrindo o pagamento…" : renew ? "Renovar o premium" : "Assinar o premium"}
        </Button>
        <p className="text-center text-xs text-ink-400">
          Pix, boleto ou cartão. O premium é liberado assim que o Asaas confirmar o
          pagamento: no Pix, em segundos; no boleto, em até 3 dias úteis.
        </p>
      </div>
    </form>
  );
}
