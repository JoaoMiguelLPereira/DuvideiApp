import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getCurrentUser } from "@/lib/session";
import { getAvatarUrl } from "@/server/avatars";
import { listInstitutionsWithCourses } from "@/server/documents";
import { getUserProfileData } from "@/server/users";

import { AvatarEditor } from "./avatar-editor";
import { ProfileForm } from "./profile-form";

export const metadata: Metadata = { title: "Meu perfil" };

export default async function PerfilPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const [profileData, institutions, avatarUrl] = await Promise.all([
    getUserProfileData(user.id),
    listInstitutionsWithCourses(),
    getAvatarUrl(user.id),
  ]);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-ink-900">
            Meu perfil
          </h1>
          <p className="mt-1 text-sm text-ink-500">
            Estas informações aparecem na sua página pública{" "}
            <Link
              href={`/u/${user.handle}`}
              className="font-mono text-brand-700 hover:underline"
            >
              /u/{user.handle}
            </Link>
            .
          </p>
        </div>
        <Link href={`/u/${user.handle}`} className="text-sm font-medium text-brand-700 hover:underline">
          Ver página pública →
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Foto de perfil</CardTitle>
          <CardDescription>
            Aparece no topo do site e na sua página pública.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AvatarEditor name={user.name} avatarUrl={avatarUrl} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Dados públicos</CardTitle>
          <CardDescription>
            Bio, faculdade e curso. Deixe em branco para não exibir.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ProfileForm
            initial={{
              bio: profileData?.bio ?? null,
              institutionId: profileData?.institutionId ?? null,
              courseId: profileData?.courseId ?? null,
            }}
            institutions={institutions}
          />
        </CardContent>
      </Card>
    </div>
  );
}
