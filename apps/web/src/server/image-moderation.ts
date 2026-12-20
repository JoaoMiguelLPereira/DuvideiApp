import { imageVerdict, type ImageModerationResult } from "@respondeaki/core";
import { prisma } from "@respondeaki/db";

/**
 * Moderação automática de fotos com a Sightengine. Sem as chaves
 * (SIGHTENGINE_API_USER / SIGHTENGINE_API_SECRET) fica desligada e tudo passa,
 * como no ambiente local.
 *
 * Cada modelo ligado conta como uma operação no plano da Sightengine; dá para
 * enxugar a lista com SIGHTENGINE_MODELS.
 */
const DEFAULT_MODELS =
  "nudity-2.1,gore-2.0,offensive-2.0,self-harm,text-content,qr-content,face-attributes";

const TIMEOUT_MS = 8_000;

export type ModerationOutcome =
  | ImageModerationResult
  /** sem chave configurada: nada foi checado */
  | { verdict: "skipped"; reasons: [] }
  /** a API falhou: quem chamou decide (o feed esconde e manda para a fila) */
  | { verdict: "error"; reasons: string[] };

export function imageModerationEnabled(): boolean {
  return Boolean(process.env.SIGHTENGINE_API_USER && process.env.SIGHTENGINE_API_SECRET);
}

export async function moderateImage(bytes: Buffer, contentType: string): Promise<ModerationOutcome> {
  if (!imageModerationEnabled()) return { verdict: "skipped", reasons: [] };

  const form = new FormData();
  form.set("media", new Blob([new Uint8Array(bytes)], { type: contentType }), "foto");
  form.set("models", process.env.SIGHTENGINE_MODELS?.trim() || DEFAULT_MODELS);
  form.set("api_user", process.env.SIGHTENGINE_API_USER!);
  form.set("api_secret", process.env.SIGHTENGINE_API_SECRET!);

  try {
    const response = await fetch("https://api.sightengine.com/1.0/check.json", {
      method: "POST",
      body: form,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const data = (await response.json().catch(() => null)) as
      | { status?: string; error?: { message?: string } }
      | null;

    if (!response.ok || data?.status !== "success") {
      const message = data?.error?.message ?? `HTTP ${response.status}`;
      console.error("[image-moderation] Sightengine recusou:", message);
      return { verdict: "error", reasons: ["moderação automática indisponível"] };
    }

    return imageVerdict(data);
  } catch (error) {
    console.error("[image-moderation] falha ao chamar a Sightengine:", error);
    return { verdict: "error", reasons: ["moderação automática indisponível"] };
  }
}

/** Mensagem para quem tentou enviar uma foto bloqueada. */
export const BLOCKED_IMAGE_MESSAGE =
  "Essa foto não pode ser publicada: ela parece violar as regras da comunidade.";

/**
 * Abre uma denúncia em nome da moderação automática (sem quem denunciou),
 * para a foto aparecer na fila.
 */
export async function fileAutomaticReport(
  targetType: "FEED_POST" | "USER",
  targetId: string,
  reasons: string[],
  where?: string,
): Promise<void> {
  await prisma.report.create({
    data: {
      targetType,
      targetId,
      reporterId: null,
      reason: "AUTOMATIC",
      details: [where, reasons.join("; ")].filter(Boolean).join(": ") || null,
    },
    select: { id: true },
  });
}
