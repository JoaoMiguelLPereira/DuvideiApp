import { revalidatePath } from "next/cache";

import { apiRoute, HttpError } from "@/lib/api-route";
import { deleteOwnDocument, DocumentError } from "@/server/documents";

type Params = { params: Promise<{ id: string }> };

/** Exclui um material enviado pela própria pessoa. */
export async function DELETE(request: Request, { params }: Params) {
  const { id } = await params;
  return apiRoute(
    request,
    { scope: "documents/delete", limit: { limit: 20, windowMs: 60_000 } },
    async (user) => {
      try {
        await deleteOwnDocument(user.id, id);
      } catch (error) {
        if (error instanceof DocumentError) {
          throw new HttpError(error.message, error.status);
        }
        throw error;
      }
      revalidatePath("/biblioteca", "layout");
      return { ok: true };
    },
  );
}
