import { NextResponse } from "next/server";

import { clientIp, rateLimit } from "@/lib/rate-limit";
import { getCurrentUser } from "@/lib/session";
import { getDocumentFile } from "@/server/documents";

type Params = { params: Promise<{ id: string }> };

/**
 * Entrega o PDF com permissão e contadores. Em produção, para arquivos grandes,
 * o próximo passo é redirecionar para uma URL assinada de curta duração em vez
 * de passar o binário pelo servidor.
 */
export async function GET(request: Request, { params }: Params) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const ip = clientIp(request.headers);
  const userLimit = rateLimit(`doc-file:user:${user.id}`, {
    limit: 30,
    windowMs: 60_000,
  });
  const ipLimit = rateLimit(`doc-file:ip:${ip}`, {
    limit: 60,
    windowMs: 60_000,
  });
  if (!userLimit.allowed || !ipLimit.allowed) {
    const retryAfter = Math.max(
      userLimit.retryAfterSeconds,
      ipLimit.retryAfterSeconds,
    );
    return NextResponse.json(
      { error: "Muitos downloads em sequência. Aguarde alguns segundos." },
      {
        status: 429,
        headers: {
          "Retry-After": String(retryAfter),
          "Cache-Control": "no-store",
        },
      },
    );
  }

  const { id } = await params;
  const download = new URL(request.url).searchParams.get("download") === "1";

  const result = await getDocumentFile(id, user.id, { download });
  if (!result) {
    return NextResponse.json(
      { error: "Documento não encontrado." },
      { status: 404 },
    );
  }

  const bytes = result.buffer;
  const body = bytes.buffer.slice(
    bytes.byteOffset,
    bytes.byteOffset + bytes.byteLength,
  ) as ArrayBuffer;

  const filename = encodeURIComponent(`${result.document.title}.pdf`);
  const disposition = download ? "attachment" : "inline";

  return new Response(body, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Length": String(bytes.byteLength),
      "Content-Disposition": `${disposition}; filename="documento.pdf"; filename*=UTF-8''${filename}`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
