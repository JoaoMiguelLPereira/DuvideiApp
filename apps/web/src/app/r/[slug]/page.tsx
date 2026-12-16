import { redirect } from "next/navigation";

import {
  REEL_SHORT_LINKS,
  normalizeReelSlug,
  resolveReelDestination,
} from "@/lib/reel-links";
import { getCurrentUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function ReelShortLinkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug: rawSlug } = await params;
  const slug = normalizeReelSlug(rawSlug);
  const user = await getCurrentUser();

  if (!user) {
    const nextPath = REEL_SHORT_LINKS[slug] ? `/r/${slug}` : "/aulas";
    redirect(`/cadastrar?de=${encodeURIComponent(nextPath)}`);
  }

  redirect(resolveReelDestination(user.id, slug));
}
