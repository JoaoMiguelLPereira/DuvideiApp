/**
 * Decide o que fazer com uma foto a partir da resposta da Sightengine
 * (POST /1.0/check.json). A leitura é defensiva: campo que não veio conta
 * como zero, para que uma mudança no formato nunca derrube o envio.
 *
 * - "block": nem salva (conteúdo sexual explícito, gore, menor + nudez...)
 * - "review": publica escondido e vai para a fila da moderação
 * - "allow": segue normal
 */
export type ImageVerdict = "allow" | "review" | "block";

export type ImageModerationResult = {
  verdict: ImageVerdict;
  /** motivos legíveis, em português, para a fila da moderação */
  reasons: string[];
};

type Json = Record<string, unknown>;

const num = (value: unknown): number =>
  typeof value === "number" && Number.isFinite(value) ? value : 0;

const obj = (value: unknown): Json =>
  value && typeof value === "object" && !Array.isArray(value) ? (value as Json) : {};

const list = (value: unknown): unknown[] => (Array.isArray(value) ? value : []);

/** Limites. Acima de BLOCK recusa; acima de REVIEW manda para a fila. */
export const IMAGE_THRESHOLDS = {
  sexual: { block: 0.8, review: 0.4 },
  suggestive: { review: 0.8 },
  gore: { block: 0.85, review: 0.5 },
  selfHarm: { block: 0.85, review: 0.5 },
  offensive: { review: 0.6 },
  /** rosto provavelmente de menor */
  minor: 0.5,
  /** com menor na foto, qualquer sinal de nudez já bloqueia */
  minorNudity: 0.3,
} as const;

const pct = (value: number) => `${Math.round(value * 100)}%`;

export function imageVerdict(response: unknown): ImageModerationResult {
  const data = obj(response);
  const block: string[] = [];
  const review: string[] = [];

  // nudez (nudity-2.1)
  const nudity = obj(data.nudity);
  const sexual = Math.max(
    num(nudity.sexual_activity),
    num(nudity.sexual_display),
    num(nudity.erotica),
  );
  const suggestive = num(nudity.very_suggestive);
  if (sexual >= IMAGE_THRESHOLDS.sexual.block) block.push(`conteúdo sexual (${pct(sexual)})`);
  else if (sexual >= IMAGE_THRESHOLDS.sexual.review) review.push(`possível conteúdo sexual (${pct(sexual)})`);
  else if (suggestive >= IMAGE_THRESHOLDS.suggestive.review) {
    review.push(`foto muito sugestiva (${pct(suggestive)})`);
  }

  // menor de idade (face-attributes) + nudez
  const minor = Math.max(0, ...list(data.faces).map((face) => num(obj(obj(face).attributes).minor)));
  if (minor >= IMAGE_THRESHOLDS.minor && Math.max(sexual, suggestive) >= IMAGE_THRESHOLDS.minorNudity) {
    block.push(`possível menor com nudez (menor ${pct(minor)})`);
  }

  // gore (gore-2.0)
  const gore = num(obj(data.gore).prob);
  if (gore >= IMAGE_THRESHOLDS.gore.block) block.push(`violência gráfica (${pct(gore)})`);
  else if (gore >= IMAGE_THRESHOLDS.gore.review) review.push(`possível violência gráfica (${pct(gore)})`);

  // automutilação (self-harm)
  const selfHarm = num(obj(data["self-harm"]).prob);
  if (selfHarm >= IMAGE_THRESHOLDS.selfHarm.block) block.push(`automutilação (${pct(selfHarm)})`);
  else if (selfHarm >= IMAGE_THRESHOLDS.selfHarm.review) {
    review.push(`possível automutilação (${pct(selfHarm)})`);
  }

  // símbolos de ódio e gestos ofensivos (offensive-2.0)
  const offensive = obj(data.offensive);
  const symbols = Object.entries(offensive)
    .filter(([key, value]) => key !== "prob" && num(value) >= IMAGE_THRESHOLDS.offensive.review)
    .map(([key]) => key.replace(/_/g, " "));
  if (symbols.length > 0) review.push(`símbolo ou gesto ofensivo (${symbols.join(", ")})`);

  // texto escrito na foto (text-content) e QR code (qr-content)
  const textHits = (source: Json, label: string) => {
    const kinds: [string, string][] = [
      ["profanity", "palavrão"],
      ["personal", "dado pessoal"],
      ["link", "link"],
      ["social", "rede social"],
      ["spam", "spam"],
      ["content-trade", "venda de conteúdo"],
      ["money-transaction", "pedido de dinheiro"],
      ["extremism", "extremismo"],
    ];
    for (const [key, name] of kinds) {
      if (list(source[key]).length > 0) review.push(`${name} ${label}`);
    }
  };
  textHits(obj(data.text), "escrito na foto");
  textHits(obj(data.qr), "em QR code");

  if (block.length > 0) return { verdict: "block", reasons: [...block, ...review] };
  if (review.length > 0) return { verdict: "review", reasons: review };
  return { verdict: "allow", reasons: [] };
}
