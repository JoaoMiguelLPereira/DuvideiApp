import { hapticLight, isNativeCapacitor } from "@/lib/haptics";

function isShareCancel(error: unknown): boolean {
  if (!error) return false;
  if (error instanceof Error) {
    const msg = error.message.toLowerCase();
    return (
      error.name === "AbortError" ||
      msg.includes("cancel") ||
      msg.includes("dismiss")
    );
  }
  return false;
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Falha ao ler arquivo."));
    reader.onload = () => {
      const result = reader.result;
      if (typeof result !== "string") {
        reject(new Error("Formato inesperado."));
        return;
      }
      const comma = result.indexOf(",");
      resolve(comma >= 0 ? result.slice(comma + 1) : result);
    };
    reader.readAsDataURL(blob);
  });
}

/**
 * Compartilha um link usando o Share Sheet nativo no app (Android/iOS),
 * Web Share API no navegador mobile, ou copia para a área de transferência no desktop.
 */
export async function shareLink({
  title,
  text,
  url,
}: {
  title?: string;
  text?: string;
  url: string;
}): Promise<"shared" | "copied" | "cancelled"> {
  if (isNativeCapacitor()) {
    try {
      hapticLight();
      const { Share } = await import("@capacitor/share");
      await Share.share({
        title,
        text,
        url,
        dialogTitle: title,
      });
      return "shared";
    } catch (error) {
      if (isShareCancel(error)) return "cancelled";
      throw error;
    }
  }

  if (
    typeof navigator !== "undefined" &&
    typeof navigator.share === "function" &&
    window.matchMedia("(pointer: coarse)").matches
  ) {
    try {
      await navigator.share({ title, text, url });
      return "shared";
    } catch (error) {
      if (isShareCancel(error)) return "cancelled";
      throw error;
    }
  }

  await navigator.clipboard.writeText(url);
  return "copied";
}

/**
 * Compartilha um arquivo (PNG ou vídeo do story) usando `@capacitor/filesystem` +
 * `@capacitor/share` dentro do app nativo, ou `navigator.share({ files })` na web.
 */
export async function shareFile(
  file: File,
  options?: { title?: string; text?: string },
): Promise<"shared" | "cancelled"> {
  if (isNativeCapacitor()) {
    const [{ Filesystem, Directory }, { Share }] = await Promise.all([
      import("@capacitor/filesystem"),
      import("@capacitor/share"),
    ]);

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const path = `share/${Date.now()}-${safeName}`;
    const data = await blobToBase64(file);

    // Limpa arquivos antigos da pasta temporária sem travar o compartilhamento
    void Filesystem.rmdir({
      path: "share",
      directory: Directory.Cache,
      recursive: true,
    }).catch(() => undefined);

    const written = await Filesystem.writeFile({
      path,
      data,
      directory: Directory.Cache,
      recursive: true,
    });

    try {
      hapticLight();
      await Share.share({
        files: [written.uri],
        title: options?.title,
        text: options?.text,
        dialogTitle: options?.title,
      });
      return "shared";
    } catch (error) {
      if (isShareCancel(error)) return "cancelled";
      throw error;
    }
  }

  try {
    await navigator.share({
      files: [file],
      title: options?.title,
      text: options?.text,
    });
    return "shared";
  } catch (error) {
    if (isShareCancel(error)) return "cancelled";
    throw error;
  }
}
