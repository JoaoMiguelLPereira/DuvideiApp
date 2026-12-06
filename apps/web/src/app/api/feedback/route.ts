import { feedbackSchema } from "@respondeaki/core";

import { apiRoute } from "@/lib/api-route";
import { createFeedback } from "@/server/feedback";

export async function POST(request: Request) {
  return apiRoute(
    request,
    { scope: "feedback", schema: feedbackSchema, limit: { limit: 5, windowMs: 10 * 60_000 } },
    (user, body) => createFeedback(user.id, body),
  );
}
