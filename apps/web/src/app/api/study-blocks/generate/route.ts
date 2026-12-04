import { generatePlanSchema } from "@respondeaki/core";

import { apiRoute } from "@/lib/api-route";
import { generateStudyPlan } from "@/server/study-blocks";

export async function POST(request: Request) {
  return apiRoute(
    request,
    { scope: "study-plan", schema: generatePlanSchema, limit: { limit: 10, windowMs: 60_000 } },
    (user, body) => generateStudyPlan(user.id, body),
  );
}
