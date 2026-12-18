import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { prisma } from "@respondeaki/db";

import { VerifiedBadge } from "@/components/premium-lock";
import { Card, CardContent } from "@/components/ui/card";
import { isNativeAppUserAgent } from "@/lib/native-app";
import { getCurrentUser } from "@/lib/session";
import { FREE_FLASHCARDS_PER_DAY, isPremium, premiumActive } from "@/server/premium";
import {
  activePremiumSubscription,
  formatBRL,
  getPremiumOffers,
  isSubscriptionPlan,
  MONTHLY_PAYMENTS,
  openPremiumPayment,
  type PremiumOffer,
} from "@/server/premium-payments";
import { PREMIUM_TRIAL_DAYS, premiumTrialEligible } from "@/server/premium-trial";
import { activeStoreSubscription } from "@/server/store-subscriptions";

import { PremiumCheckout, type PlanCard } from "./premium-checkout";
import { PremiumTrial } from "./premium-trial";
import { StorePurchase } from "./store-purchase";

export const metadata: Metadata = { title: "Premium" };

const PERKS: { icon: React.ReactNode; title: string; free: string; premium: string }[] = [
  {
    icon: "🎬",
    title: "Aulas gravadas",
    free: "Só as aulas em texto",
    premium: "Vídeo das aulas junto do conteúdo",
  },
  {
    icon: "📝",
    title: "Correção das provas antigas",
    free: "Enunciados e dicas",
    premium: "Resolução completa e gabarito de cada questão",
  },
  {
    icon: "🃏",
    title: "Flashcards",
    free: `${FREE_FLASHCARDS_PER_DAY} cartões por dia`,
    premium: "Sem limite",
  },
  {
    icon: "🎨",
    title: "Temas do site",
    free: "Claro e Escuro",
    premium: "Todos os temas",
  },
  {
    icon: "📸",
    title: "Etiquetas para o story",
    free: "Parciais, números, hora de início, recibo e chips",
    premium: "Também semana em barras, contagem para a prova e replay em vídeo",
  },
  {
    icon: "📅",
    title: "Lembretes do calendário",
    free: "Visual padrão",
    premium: "Skin premium nos lembretes",
  },
  {
    icon: <VerifiedBadge className="size-6" />,
    title: "Selo de verificado",
    free: "—",
    premium: "Selo azul ao lado do seu nome no perfil",
  },
];

const PLAN_NAMES: Record<PremiumOffer["plan"], string> = {
  MONTHLY: "Mensal",
  SEMIANNUAL: "Semestral",
  SINGLE: "1 mês",
  YEARLY: "Anual",
};

function planCards(
  offers: PremiumOffer[],
  subscription: { plan: PremiumOffer["plan"]; paid: number; totalPayments: number } | null,
): PlanCard[] {
  const monthly = offers.find((offer) => offer.plan === "MONTHLY");
  return offers.map((offer): PlanCard => {
    const base = {
      plan: offer.plan,
      title: PLAN_NAMES[offer.plan],
      price: formatBRL(offer.priceCents),
      priceSuffix: "",
      highlight: null,
      disabledReason: null,
    };
    if (isSubscriptionPlan(offer.plan)) {
      return {
        ...base,
        priceSuffix: "/mês",
        detail: `${offer.payments} mensalidades, uma por mês`,
        // uma assinatura por vez: com uma ativa, as duas ficam travadas
        disabledReason: subscription
          ? `Sua assinatura ${PLAN_NAMES[subscription.plan].toLowerCase()} está ativa (${subscription.paid} de ${subscription.totalPayments} pagas)`
          : null,
      };
    }
    if (offer.plan === "SINGLE") {
      return { ...base, detail: "Pagamento único, sem compromisso" };
    }
    // anual: mostra quanto sai por mês e quanto economiza frente à mensal
    const perMonth = formatBRL(Math.round(offer.priceCents / 12));
    const fullYear = monthly ? monthly.priceCents * MONTHLY_PAYMENTS : null;
    const saving =
      fullYear && fullYear > offer.priceCents
        ? Math.round((1 - offer.priceCents / fullYear) * 100)
        : null;
    return {
      ...base,
      detail: saving
        ? `Sai por ${perMonth}/mês · economize ${saving}%`
        : `Sai por ${perMonth}/mês`,
      highlight: "Mais vantajoso",
    };
  });
}

function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "America/Sao_Paulo",
  }).format(date);
}

export default async function PremiumPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const nativeApp = isNativeAppUserAgent((await headers()).get("user-agent"));
  const [premium, trialEligible, storeSub] = await Promise.all([
    isPremium(user.id),
    premiumTrialEligible(user.id),
    activeStoreSubscription(user.id),
  ]);
  const row = await prisma.user.findUnique({
    where: { id: user.id },
    select: { premiumUntil: true, premiumTrialUsedAt: true, role: true },
  });
  // no teste grátis enquanto o premium não passa do fim do teste (nada pago depois)
  const onTrial =
    row?.premiumUntil != null &&
    row.premiumTrialUsedAt != null &&
    row.premiumUntil.getTime() - row.premiumTrialUsedAt.getTime() <=
      PREMIUM_TRIAL_DAYS * 86_400_000;
  const offers = nativeApp ? [] : getPremiumOffers();
  // admins já têm tudo liberado; no site, bloqueia Asaas se já assina pela loja
  const canBuy = !nativeApp && !storeSub && offers.length > 0 && row?.role !== "ADMIN";
  const [openPayment, subscription] = canBuy
    ? await Promise.all([openPremiumPayment(user.id), activePremiumSubscription(user.id)])
    : [null, null];
  const cards = planCards(offers, subscription);
  const defaultPlan =
    cards.find((card) => card.plan === "YEARLY" && !card.disabledReason)?.plan ??
    cards.find((card) => !card.disabledReason)?.plan ??
    cards[0]?.plan ??
    "SINGLE";

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 p-6 text-white shadow-sm sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-white/80">
          Fokar Premium
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          {premium ? "Você é premium ✨" : "Estude sem limites"}
        </h1>
        <p className="mt-2 max-w-lg text-sm text-white/90">
          {premium
            ? row?.premiumUntil
              ? onTrial
                ? `Seu teste grátis vale até ${formatDate(row.premiumUntil)}. Assine para não perder o acesso.`
                : `Seu premium vale até ${formatDate(row.premiumUntil)}.`
              : "Tudo liberado na sua conta."
            : "Aulas gravadas, correção das provas, flashcards à vontade, todos os temas e o selo de verificado."}
        </p>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="grid grid-cols-[1fr_auto_auto] gap-x-4 border-b border-ink-100 px-5 py-3 text-xs font-semibold uppercase tracking-wide text-ink-400">
            <span>Recurso</span>
            <span className="w-28 text-center sm:w-40">Grátis</span>
            <span className="w-28 text-center text-amber-700 sm:w-40">Premium</span>
          </div>
          <ul className="divide-y divide-ink-100">
            {PERKS.map((perk) => (
              <li
                key={perk.title}
                className="grid grid-cols-[1fr_auto_auto] items-center gap-x-4 px-5 py-3 text-sm"
              >
                <span className="flex items-center gap-2 font-medium text-ink-900">
                  <span aria-hidden className="flex w-6 justify-center text-lg">
                    {perk.icon}
                  </span>
                  {perk.title}
                </span>
                <span className="w-28 text-center text-xs text-ink-500 sm:w-40">{perk.free}</span>
                <span className="w-28 text-center text-xs font-medium text-ink-800 sm:w-40">
                  {perk.premium}
                </span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {trialEligible && !premium ? <PremiumTrial days={PREMIUM_TRIAL_DAYS} /> : null}

      {canBuy && openPayment ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-amber-50 px-5 py-4 text-sm ring-1 ring-inset ring-amber-200">
          <span className="text-amber-900">
            {isSubscriptionPlan(openPayment.plan) ? "Mensalidade" : "Cobrança"} de{" "}
            <strong>{formatBRL(openPayment.amountCents)}</strong> aberta, vence em{" "}
            {formatDate(openPayment.dueDate)}.
          </span>
          <a
            href={openPayment.invoiceUrl}
            className="rounded-full bg-amber-500 px-4 py-1.5 font-medium text-white hover:bg-amber-600"
          >
            Pagar agora
          </a>
        </div>
      ) : null}

      {nativeApp ? (
        <Card>
          <CardContent className="p-6">
            <StorePurchase
              userId={user.id}
              apiKeys={{
                ios: process.env.REVENUECAT_IOS_API_KEY ?? null,
                android: process.env.REVENUECAT_ANDROID_API_KEY ?? null,
              }}
              premiumActive={premiumActive(row?.premiumUntil)}
              premiumUntilLabel={row?.premiumUntil ? formatDate(row.premiumUntil) : null}
              storeSubscription={
                storeSub
                  ? {
                      store: storeSub.store,
                      willRenew: storeSub.willRenew,
                      expiresLabel: storeSub.expiresAt ? formatDate(storeSub.expiresAt) : null,
                    }
                  : null
              }
            />
          </CardContent>
        </Card>
      ) : storeSub ? (
        <Card>
          <CardContent className="p-6 text-sm text-ink-600">
            Sua assinatura é feita pela{" "}
            <strong>{storeSub.store === "APP_STORE" ? "App Store" : "Google Play"}</strong>.
            Para cancelar ou trocar de plano, use o app do Fokar ou as configurações da loja.
          </CardContent>
        </Card>
      ) : canBuy ? (
        <Card>
          <CardContent className="p-6">
            <PremiumCheckout plans={cards} defaultPlan={defaultPlan} renew={premium} />
          </CardContent>
        </Card>
      ) : premium ? null : (
        <p className="text-center text-sm text-ink-500">
          A assinatura pelo site chega em breve. Por enquanto, o premium é ativado
          pela equipe do Fokar.
        </p>
      )}
    </div>
  );
}
