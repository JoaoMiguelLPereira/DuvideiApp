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
import { getAccountDeletionInfo } from "@/server/account-data";
import { getAvatarUrl } from "@/server/avatars";
import { listBlockedUsers } from "@/server/blocks";
import { getHandleChangeInfo, getUserProfileData } from "@/server/users";

import { AccountData } from "../account-data";
import { AvatarEditor } from "./avatar-editor";
import { BlockedUsersList } from "./blocked-users";
import { HandleChangeForm } from "./handle-change-form";
import { ProfileForm } from "./profile-form";
import { PushSettings } from "./push-settings";

export const metadata: Metadata = { title: "Editar perfil" };

export default async function PerfilPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const [profileData, avatarUrl, deletionInfo, handleInfo, blockedUsers] =
    await Promise.all([
      getUserProfileData(user.id),
      getAvatarUrl(user.id),
      getAccountDeletionInfo(user.id),
      getHandleChangeInfo(user.id),
      listBlockedUsers(user.id),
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

      {handleInfo ? (
        <Card id="usuario" className="scroll-mt-20">
          <CardHeader>
            <CardTitle>Nome de usuário</CardTitle>
            <CardDescription>
              Seu @ aparece no feed, nos grupos e no link do seu perfil.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <HandleChangeForm
              current={handleInfo.handle}
              premium={handleInfo.premium}
              availableAt={handleInfo.availableAt}
            />
          </CardContent>
        </Card>
      ) : null}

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

      <PushSettings />

      <Card id="bloqueados">
        <CardHeader>
          <CardTitle>Contas bloqueadas</CardTitle>
          <CardDescription>
            Pessoas bloqueadas não aparecem no seu feed nem podem mandar
            mensagens ou desafios para você.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <BlockedUsersList initial={blockedUsers} />
        </CardContent>
      </Card>

      <Card id="dados">
        <CardHeader>
          <CardTitle>Seus dados</CardTitle>
          <CardDescription>
            Baixe uma cópia de tudo o que o Fokar guarda sobre você, ou exclua sua conta.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AccountData handle={user.handle} info={deletionInfo} />
        </CardContent>
      </Card>
    </div>
  );
}
