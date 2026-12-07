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
import { getUserProfileData } from "@/server/users";

import { AvatarEditor } from "./avatar-editor";
import { ProfileForm } from "./profile-form";

export const metadata: Metadata = { title: "Editar perfil" };

export default async function PerfilPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const [profileData, avatarUrl] = await Promise.all([
    getUserProfileData(user.id),
    getAvatarUrl(user.id),
  ]);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Link href="/perfil" className="text-sm font-medium text-link-700 hover:underline">
        ← Meu perfil
      </Link>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-ink-900">
            Editar perfil
          </h1>
          <p className="mt-1 text-sm text-ink-500">
            Estas informações aparecem na sua página pública{" "}
            <Link
              href={`/u/${user.handle}`}
              className="font-mono text-link-700 hover:underline"
            >
              /u/{user.handle}
            </Link>
            .
          </p>
        </div>
        <Link href={`/u/${user.handle}`} className="text-sm font-medium text-link-700 hover:underline">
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
            Bio, Instagram, faculdade e curso. Deixe em branco para não exibir.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ProfileForm
            initial={{
              bio: profileData?.bio ?? null,
              instagram: profileData?.instagram ?? null,
              institution: profileData?.institution ?? null,
              course: profileData?.course ?? null,
            }}
          />
        </CardContent>
      </Card>
    </div>
  );
}
