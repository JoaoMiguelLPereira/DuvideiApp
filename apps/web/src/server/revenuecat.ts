import { z } from "zod";

const entitlementSchema = z
  .object({
    expires_date: z.string().nullable().optional(),
    product_identifier: z.string(),
  })
  .passthrough();

const subscriptionSchema = z
  .object({
    expires_date: z.string().nullable().optional(),
    store: z.string(),
    is_sandbox: z.boolean().optional().default(false),
    unsubscribe_detected_at: z.string().nullable().optional(),
    billing_issues_detected_at: z.string().nullable().optional(),
    refunded_at: z.string().nullable().optional(),
  })
  .passthrough();

const subscriberResponseSchema = z
  .object({
    subscriber: z
      .object({
        entitlements: z.record(z.string(), entitlementSchema).optional().default({}),
        subscriptions: z.record(z.string(), subscriptionSchema).optional().default({}),
        management_url: z.string().nullable().optional(),
      })
      .passthrough(),
  })
  .passthrough();

export type RevenueCatSubscriber = z.infer<typeof subscriberResponseSchema>["subscriber"];

export function revenueCatConfigured(): boolean {
  return Boolean(process.env.REVENUECAT_SECRET_KEY);
}

export function entitlementId(): string {
  return process.env.REVENUECAT_ENTITLEMENT_ID || "premium";
}

export class RevenueCatError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = "RevenueCatError";
  }
}

/**
 * Busca o estado atual do assinante na API REST v1 do RevenueCat.
 * É a fonte da verdade para validar compras e renovar/revogar o premium.
 */
export async function getSubscriber(appUserId: string): Promise<RevenueCatSubscriber> {
  const secret = process.env.REVENUECAT_SECRET_KEY;
  if (!secret) {
    throw new RevenueCatError("REVENUECAT_SECRET_KEY não configurado.", 503);
  }

  const url = `https://api.revenuecat.com/v1/subscribers/${encodeURIComponent(appUserId)}`;
  const response = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${secret}`,
      Accept: "application/json",
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new RevenueCatError(
      `RevenueCat respondeu ${response.status}`,
      response.status,
    );
  }

  const json: unknown = await response.json();
  const parsed = subscriberResponseSchema.safeParse(json);
  if (!parsed.success) {
    throw new RevenueCatError("Resposta inesperada do RevenueCat.", 502);
  }
  return parsed.data.subscriber;
}
