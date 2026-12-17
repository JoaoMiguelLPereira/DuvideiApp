import {
  CopyObjectCommand,
  CreateBucketCommand,
  DeleteObjectCommand,
  GetObjectCommand,
  HeadObjectCommand,
  PutBucketCorsCommand,
  PutBucketLifecycleConfigurationCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const endpoint = process.env.S3_ENDPOINT ?? "http://localhost:9000";

export const BUCKET = process.env.S3_BUCKET ?? "pdfs";

const globalForS3 = globalThis as unknown as { s3?: S3Client };

const accessKeyId = process.env.S3_ACCESS_KEY;
const secretAccessKey = process.env.S3_SECRET_KEY;
// no `next build` os módulos são avaliados sem os segredos (que só existem no
// runtime); a checagem vale para o servidor rodando
const isBuildPhase = process.env.NEXT_PHASE === "phase-production-build";
if (
  process.env.NODE_ENV === "production" &&
  !isBuildPhase &&
  (!accessKeyId || !secretAccessKey)
) {
  // sem credencial explícita, o código abaixo cairia nas de dev silenciosamente
  throw new Error(
    "S3_ACCESS_KEY e S3_SECRET_KEY são obrigatórias em produção.",
  );
}

export const s3 =
  globalForS3.s3 ??
  new S3Client({
    endpoint,
    region: process.env.S3_REGION ?? "us-east-1",
    forcePathStyle: process.env.S3_FORCE_PATH_STYLE !== "false",
    // o SDK passou a pôr checksum CRC32 em toda requisição, inclusive na URL
    // assinada; o PUT do browser não manda esse checksum e R2/RustFS recusam.
    // Só calcula quando a operação exige.
    requestChecksumCalculation: "WHEN_REQUIRED",
    responseChecksumValidation: "WHEN_REQUIRED",
    credentials: {
      accessKeyId: accessKeyId ?? "respondeaki",
      secretAccessKey: secretAccessKey ?? "respondeaki123",
    },
  });

if (process.env.NODE_ENV !== "production") {
  globalForS3.s3 = s3;
}

/**
 * Garante que o bucket exista e aceite PUT direto do browser (CORS).
 * Idempotente e executado uma vez por processo — dispensa container "mc init"
 * e funciona igual em MinIO, RustFS e Cloudflare R2.
 */
let bucketReady: Promise<void> | null = null;

export function ensureBucket(): Promise<void> {
  // Google Cloud Storage não aceita CORS/lifecycle no formato S3 e a chave de
  // produção não tem permissão de admin: lá o bucket é configurado pelo
  // scripts/gcs-setup.sh e isto é desligado com S3_MANAGE_BUCKET="false".
  if (process.env.S3_MANAGE_BUCKET === "false") {
    return Promise.resolve();
  }

  bucketReady ??= (async () => {
    try {
      await s3.send(new CreateBucketCommand({ Bucket: BUCKET }));
    } catch {
      // já existe / sem permissão de criação — segue para o CORS
    }

    const origins = Array.from(
      new Set(
        [
          process.env.NEXT_PUBLIC_APP_URL,
          "http://localhost:3000",
          "http://127.0.0.1:3000",
        ].filter((value): value is string => Boolean(value)),
      ),
    );

    try {
      await s3.send(
        new PutBucketCorsCommand({
          Bucket: BUCKET,
          CORSConfiguration: {
            CORSRules: [
              {
                AllowedOrigins: origins,
                AllowedMethods: ["GET", "PUT", "HEAD"],
                AllowedHeaders: ["*"],
                ExposeHeaders: ["ETag"],
                MaxAgeSeconds: 3000,
              },
            ],
          },
        }),
      );
    } catch (error) {
      console.warn("[storage] não foi possível configurar CORS:", error);
    }

    // Uploads ainda não publicados ficam em `uploads/`; ao publicar, o arquivo
    // é validado e movido para `documents/`. Quem pede a URL assinada e não
    // termina deixaria arquivos (de qualquer tamanho) para sempre: expira em 1 dia.
    try {
      await s3.send(
        new PutBucketLifecycleConfigurationCommand({
          Bucket: BUCKET,
          LifecycleConfiguration: {
            Rules: [
              {
                ID: "expira-uploads-abandonados",
                Status: "Enabled",
                Filter: { Prefix: "uploads/" },
                Expiration: { Days: 1 },
                AbortIncompleteMultipartUpload: { DaysAfterInitiation: 1 },
              },
            ],
          },
        }),
      );
    } catch (error) {
      console.warn("[storage] não foi possível configurar a expiração de uploads:", error);
    }
  })();

  return bucketReady;
}

/** URL temporária para o browser enviar o PDF/capa direto ao storage. */
export async function createUploadUrl(
  key: string,
  contentType = "application/pdf",
  contentLength?: number,
): Promise<string> {
  await ensureBucket();

  return getSignedUrl(
    s3,
    new PutObjectCommand({
      Bucket: BUCKET,
      Key: key,
      ContentType: contentType,
      ...(contentLength !== undefined ? { ContentLength: contentLength } : {}),
    }),
    { expiresIn: 600 },
  );
}

export async function objectExists(
  key: string,
): Promise<{ size: number } | null> {
  try {
    const head = await s3.send(
      new HeadObjectCommand({ Bucket: BUCKET, Key: key }),
    );
    return { size: head.ContentLength ?? 0 };
  } catch {
    return null;
  }
}

export async function readObject(
  key: string,
  maxBytes?: number,
): Promise<Buffer> {
  const result = await s3.send(
    new GetObjectCommand({ Bucket: BUCKET, Key: key }),
  );

  if (
    maxBytes !== undefined &&
    result.ContentLength !== undefined &&
    result.ContentLength > maxBytes
  ) {
    throw new Error(`Objeto excede o limite permitido: ${key}`);
  }

  const stream = result.Body?.transformToWebStream();
  if (!stream) throw new Error(`Objeto vazio: ${key}`);

  const reader = stream.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;
      total += value.byteLength;
      if (maxBytes !== undefined && total > maxBytes) {
        await reader.cancel();
        throw new Error(`Objeto excede o limite permitido: ${key}`);
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  return Buffer.concat(chunks, total);
}

export async function copyObject(
  sourceKey: string,
  targetKey: string,
  contentType = "application/pdf",
): Promise<void> {
  const encodedSource = sourceKey
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");

  await s3.send(
    new CopyObjectCommand({
      Bucket: BUCKET,
      CopySource: `${BUCKET}/${encodedSource}`,
      Key: targetKey,
      ContentType: contentType,
      MetadataDirective: "REPLACE",
    }),
  );
}

export async function deleteObject(key: string): Promise<void> {
  await s3
    .send(new DeleteObjectCommand({ Bucket: BUCKET, Key: key }))
    .catch(() => undefined);
}

/** URL temporária para baixar um arquivo privado (usada pela equipe). */
export async function createDownloadUrl(
  key: string,
  filename?: string,
  expiresIn = 300,
): Promise<string> {
  return getSignedUrl(
    s3,
    new GetObjectCommand({
      Bucket: BUCKET,
      Key: key,
      ...(filename
        ? {
            ResponseContentDisposition: `inline; filename*=UTF-8''${encodeURIComponent(filename)}`,
          }
        : {}),
    }),
    { expiresIn },
  );
}

/** Só os primeiros bytes de um objeto (para conferir a assinatura do arquivo). */
export async function readObjectStart(key: string, bytes = 16): Promise<Buffer> {
  const result = await s3.send(
    new GetObjectCommand({ Bucket: BUCKET, Key: key, Range: `bytes=0-${bytes - 1}` }),
  );
  const data = await result.Body?.transformToByteArray();
  if (!data) throw new Error(`Objeto vazio: ${key}`);
  return Buffer.from(data).subarray(0, bytes);
}
