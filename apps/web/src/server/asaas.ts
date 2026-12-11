/**
 * Cliente mínimo da API v3 do Asaas (https://docs.asaas.com).
 * Configurado pelo .env: ASAAS_API_KEY e ASAAS_ENV ("sandbox" ou "production").
 */

const BASE_URLS = {
  sandbox: "https://api-sandbox.asaas.com/v3",
  production: "https://api.asaas.com/v3",
} as const;

/** Erro devolvido pelo Asaas; `status` 4xx traz a descrição dele em `message`. */
export class AsaasError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = "AsaasError";
  }
}

export function asaasConfigured(): boolean {
  return Boolean(process.env.ASAAS_API_KEY);
}

function baseUrl(): string {
  return process.env.ASAAS_ENV === "production" ? BASE_URLS.production : BASE_URLS.sandbox;
}

async function asaasFetch<T>(path: string, init: { method: string; body?: unknown }): Promise<T> {
  const apiKey = process.env.ASAAS_API_KEY;
  if (!apiKey) throw new AsaasError("ASAAS_API_KEY não configurada.", 503);

  const response = await fetch(`${baseUrl()}${path}`, {
    method: init.method,
    headers: {
      access_token: apiKey,
      "Content-Type": "application/json",
      // o Asaas recusa pedidos sem User-Agent nas contas novas
      "User-Agent": "Fokar",
    },
    body: init.body === undefined ? undefined : JSON.stringify(init.body),
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
  });

  const data = (await response.json().catch(() => null)) as
    | (T & { errors?: { code?: string; description?: string }[] })
    | null;
  if (!response.ok) {
    const description = data?.errors?.[0]?.description ?? `Asaas respondeu ${response.status}`;
    throw new AsaasError(description, response.status);
  }
  return data as T;
}

export type AsaasCustomer = { id: string };

export type AsaasPaymentStatus =
  | "PENDING"
  | "RECEIVED"
  | "CONFIRMED"
  | "OVERDUE"
  | "REFUNDED"
  | "RECEIVED_IN_CASH"
  | "REFUND_REQUESTED"
  | "REFUND_IN_PROGRESS"
  | "CHARGEBACK_REQUESTED"
  | "CHARGEBACK_DISPUTE"
  | "AWAITING_CHARGEBACK_REVERSAL"
  | "DUNNING_REQUESTED"
  | "DUNNING_RECEIVED"
  | "AWAITING_RISK_ANALYSIS";

export type AsaasPayment = {
  id: string;
  customer: string;
  status: AsaasPaymentStatus;
  value: number;
  invoiceUrl: string;
  dueDate: string;
  externalReference?: string | null;
  /** id da assinatura (sub_...) quando a cobrança é uma mensalidade */
  subscription?: string | null;
  deleted?: boolean;
};

export type AsaasSubscription = { id: string; status: "ACTIVE" | "EXPIRED" | "INACTIVE" };

export function createCustomer(input: {
  name: string;
  email: string;
  cpfCnpj: string;
  externalReference: string;
}): Promise<AsaasCustomer> {
  // notificações ligadas: na assinatura mensal com Pix/boleto, é o e-mail do
  // Asaas que leva o link de cada mensalidade
  return asaasFetch("/customers", { method: "POST", body: { ...input, notificationDisabled: false } });
}

export function updateCustomer(id: string, input: { cpfCnpj: string }): Promise<AsaasCustomer> {
  return asaasFetch(`/customers/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: { ...input, notificationDisabled: false },
  });
}

export function createPayment(input: {
  customer: string;
  value: number;
  dueDate: string;
  description: string;
  externalReference: string;
}): Promise<AsaasPayment> {
  // UNDEFINED: a pessoa escolhe Pix, boleto ou cartão na página do Asaas
  return asaasFetch("/payments", { method: "POST", body: { ...input, billingType: "UNDEFINED" } });
}

export function createSubscription(input: {
  customer: string;
  value: number;
  nextDueDate: string;
  maxPayments: number;
  description: string;
  externalReference: string;
}): Promise<AsaasSubscription> {
  return asaasFetch("/subscriptions", {
    method: "POST",
    body: { ...input, cycle: "MONTHLY", billingType: "UNDEFINED" },
  });
}

/** Remove a assinatura: o Asaas para de gerar mensalidades novas. */
export async function deleteSubscription(id: string): Promise<void> {
  await asaasFetch(`/subscriptions/${encodeURIComponent(id)}`, { method: "DELETE" });
}

/** Remove uma cobrança ainda não paga. */
export async function deletePayment(id: string): Promise<void> {
  await asaasFetch(`/payments/${encodeURIComponent(id)}`, { method: "DELETE" });
}

/** Mensalidades já geradas de uma assinatura (as futuras ainda não existem). */
export async function listSubscriptionPayments(id: string): Promise<AsaasPayment[]> {
  const page = await asaasFetch<{ data: AsaasPayment[] }>(
    `/subscriptions/${encodeURIComponent(id)}/payments`,
    { method: "GET" },
  );
  return page.data ?? [];
}

export function getPayment(id: string): Promise<AsaasPayment> {
  return asaasFetch(`/payments/${encodeURIComponent(id)}`, { method: "GET" });
}

/** Status em que o dinheiro já entrou (ou o cartão foi aprovado). */
export const ASAAS_PAID_STATUSES: ReadonlySet<AsaasPaymentStatus> = new Set([
  "RECEIVED",
  "CONFIRMED",
  "RECEIVED_IN_CASH",
]);
