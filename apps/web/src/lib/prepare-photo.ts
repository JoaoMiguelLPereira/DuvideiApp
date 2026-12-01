import {
  FEED_PHOTO_MAX_SIDE,
  fitWithin,
  MAX_FEED_PHOTO_BYTES,
} from "@respondeaki/core";

export type PreparedPhoto = { blob: Blob; width: number; height: number };

/**
 * Reduz a foto e converte para JPEG. Redesenhar no canvas também descarta os
 * metadados do arquivo, inclusive a localização GPS das fotos de celular.
 */
export async function preparePhoto(file: File): Promise<PreparedPhoto> {
  const bitmap = await createImageBitmap(file).catch(() => null);
  if (!bitmap) {
    throw new Error("Não consegui ler essa imagem. Use JPG, PNG ou WebP.");
  }

  const size = fitWithin(bitmap.width, bitmap.height, FEED_PHOTO_MAX_SIDE);
  const canvas = document.createElement("canvas");
  canvas.width = size.width;
  canvas.height = size.height;

  const context = canvas.getContext("2d");
  if (!context) throw new Error("Seu navegador não conseguiu abrir a imagem.");

  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, size.width, size.height);
  context.imageSmoothingQuality = "high";
  context.drawImage(bitmap, 0, 0, size.width, size.height);
  bitmap.close();

  for (const quality of [0.82, 0.65, 0.45, 0.3]) {
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", quality),
    );
    if (blob && blob.size <= MAX_FEED_PHOTO_BYTES) return { blob, ...size };
  }

  throw new Error("Essa foto é pesada demais. Tente outra.");
}
