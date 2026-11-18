import { NextResponse } from "next/server";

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
