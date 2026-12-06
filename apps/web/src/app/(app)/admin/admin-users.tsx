"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Fragment, useState, type ReactNode } from "react";

import { Alert, Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { Input, Select } from "@/components/ui/form";
import type { AdminUserRow, AppRole } from "@/server/admin";

const ROLE_LABEL: Record<AppRole, string> = {
  USER: "Usuário",
  MODERATOR: "Moderador",
  ADMIN: "Admin",
};

const date = new Intl.DateTimeFormat("pt-BR", { dateStyle: "short" });
const hours = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 });

export function AdminUsers({
  users,
  total,
  query,
  currentUserId,
}: {
  users: AdminUserRow[];
  total: number;
  query: string;
  currentUserId: string;
}) {
  const router = useRouter();
  const [search, setSearch] = useState(query);
  const [open, setOpen] = useState<string | null>(null);
  const [pending, setPending] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  async function call(userId: string, url: string, init: RequestInit, done: string) {
    setPending(userId);
    setError(null);
    setNotice(null);
    try {
      const response = await fetch(url, init);
      const data = (await response.json().catch(() => null)) as { error?: string } | null;
      if (!response.ok) throw new Error(data?.error ?? "Falha na ação.");
      setNotice(done);
      router.refresh();
    } catch (actionError) {
      setError(actionError instanceof Error ? actionError.message : "Erro inesperado.");
    } finally {
      setPending(null);
    }
  }

  const changeRole = (user: AdminUserRow, role: AppRole) =>
    call(
      user.id,
      `/api/admin/users/${user.id}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role }),
      },
      `@${user.handle} agora é ${ROLE_LABEL[role].toLowerCase()}.`,
    );

  const setPremium = (user: AdminUserRow, months: number) =>
    call(
      user.id,
      `/api/admin/users/${user.id}/premium`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ months }),
      },
      months > 0
        ? `@${user.handle} ganhou ${months} ${months === 1 ? "mês" : "meses"} de premium.`
        : `@${user.handle} voltou para o plano grátis.`,
    );

  const revoke = (user: AdminUserRow) =>
    call(
      user.id,
      `/api/admin/users/${user.id}/sessions`,
      { method: "DELETE" },
      `@${user.handle} foi desconectado de todos os aparelhos.`,
    );

  const remove = (user: AdminUserRow) =>
    call(
      user.id,
      `/api/admin/users/${user.id}`,
      { method: "DELETE" },
      `A conta @${user.handle} foi apagada.`,
    );

  return (
    <div className="space-y-3">
      <form
        className="flex gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          const q = search.trim();
          router.push(q ? `/admin?q=${encodeURIComponent(q)}` : "/admin");
        }}
      >
        <Input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Buscar por nome, @ ou e-mail"
          aria-label="Buscar contas"
          className="max-w-md"
        />
        <Button type="submit" variant="secondary">
          Buscar
        </Button>
      </form>

      <p className="text-xs text-ink-500">
        {total === users.length
          ? `${total} conta(s)`
          : `Mostrando ${users.length} de ${total} contas — refine a busca para ver as outras.`}
      </p>

      {error ? <Alert tone="error">{error}</Alert> : null}
      {notice ? <Alert tone="success">{notice}</Alert> : null}

      <Card className="overflow-x-auto">
        <table className="w-full min-w-[44rem] text-left text-sm">
          <thead className="border-b border-ink-200 text-xs text-ink-500">
            <tr>
              <th className="px-4 py-3 font-medium">Conta</th>
              <th className="px-4 py-3 font-medium">Papel</th>
              <th className="px-4 py-3 font-medium">Criada em</th>
              <th className="px-4 py-3 text-right font-medium">Estudo</th>
              <th className="px-4 py-3 text-right font-medium">Ações</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => {
              const self = user.id === currentUserId;
              const busy = pending === user.id;
              const expanded = open === user.id;
              return (
                <Fragment key={user.id}>
                  <tr className="border-b border-ink-100 last:border-0">
                    <td className="px-4 py-3">
                      <p className="font-medium text-ink-900">
                        {user.name}
                        {self ? <span className="ml-1.5 text-xs text-ink-500">(você)</span> : null}
                        {user.premiumUntil ? (
                          <Badge variant="warning" className="ml-1.5">
                            Premium
                          </Badge>
                        ) : null}
                      </p>
                      <p className="text-xs text-ink-500">
                        @{user.handle} · {user.email}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <Select
                        value={user.role}
                        disabled={self || busy}
                        aria-label={`Papel de @${user.handle}`}
                        onChange={(event) => void changeRole(user, event.target.value as AppRole)}
                        className="h-9 w-36 text-sm"
                      >
                        {(Object.keys(ROLE_LABEL) as AppRole[]).map((role) => (
                          <option key={role} value={role}>
                            {ROLE_LABEL[role]}
                          </option>
                        ))}
                      </Select>
                    </td>
                    <td className="px-4 py-3 tabular-nums text-ink-600">
                      {date.format(new Date(user.createdAt))}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums text-ink-600">
                      {hours.format(user.studyHours)} h
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end">
                        <Button
                          variant="ghost"
                          size="xs"
                          aria-expanded={expanded}
                          onClick={() => setOpen(expanded ? null : user.id)}
                        >
                          {expanded ? "Fechar" : "Detalhes"}
                        </Button>
                      </div>
                    </td>
                  </tr>

                  {expanded ? (
                    <tr className="border-b border-ink-100 bg-ink-50/60">
                      <td colSpan={5} className="px-4 py-4">
                        <dl className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-3">
                          <Detail label="E-mail">
                            {user.email}{" "}
                            <Badge variant={user.verified ? "success" : "warning"}>
                              {user.verified ? "confirmado" : "não confirmado"}
                            </Badge>
                          </Detail>
                          <Detail label="Login">
                            {user.hasPassword ? "senha (e Google, se vinculado)" : "só Google"}
                          </Detail>
                          <Detail label="Curso">
                            {[user.course, user.institution].filter(Boolean).join(" · ") || "—"}
                          </Detail>
                          <Detail label="Horas estudadas">
                            {hours.format(user.studyHours)} h em {user.sessions} sessão(ões)
                          </Detail>
                          <Detail label="Último estudo">
                            {user.lastStudyAt ? date.format(new Date(user.lastStudyAt)) : "—"}
                          </Detail>
                          <Detail label="Plano">
                            {user.premiumUntil
                              ? `Premium até ${date.format(new Date(user.premiumUntil))}`
                              : "Grátis"}
                          </Detail>
                          <Detail label="Conteúdo">
                            {user.documents} material(is) · {user.feedPosts} post(s) ·{" "}
                            {user.followers} seguidor(es)
                          </Detail>
                        </dl>

                        <div className="mt-4 flex flex-wrap items-center gap-2">
                          <Link
                            href={`/u/${user.handle}`}
                            className="text-sm font-medium text-link-700 hover:underline"
                          >
                            Ver perfil
                          </Link>
                          <span className="flex-1" />
                          <Button
                            variant="secondary"
                            size="sm"
                            disabled={busy}
                            onClick={() => void setPremium(user, 1)}
                          >
                            +1 mês de premium
                          </Button>
                          <Button
                            variant="secondary"
                            size="sm"
                            disabled={busy}
                            onClick={() => void setPremium(user, 12)}
                          >
                            +1 ano de premium
                          </Button>
                          {user.premiumUntil ? (
                            <ConfirmButton
                              variant="secondary"
                              size="sm"
                              disabled={busy}
                              confirmLabel="Confirmar: tirar premium"
                              onConfirm={() => void setPremium(user, 0)}
                            >
                              Tirar premium
                            </ConfirmButton>
                          ) : null}
                          <ConfirmButton
                            variant="secondary"
                            size="sm"
                            disabled={busy}
                            confirmLabel="Confirmar: desconectar"
                            onConfirm={() => void revoke(user)}
                          >
                            Derrubar sessões
                          </ConfirmButton>
                          {self ? null : (
                            <ConfirmButton
                              variant="secondary"
                              size="sm"
                              disabled={busy}
                              confirmLabel="Confirmar: apagar para sempre"
                              onConfirm={() => void remove(user)}
                            >
                              Apagar conta
                            </ConfirmButton>
                          )}
                        </div>
                        {self ? null : (
                          <p className="mt-2 text-xs text-ink-500">
                            Apagar remove a conta, os materiais enviados e os arquivos deles. Não dá
                            para desfazer.
                          </p>
                        )}
                      </td>
                    </tr>
                  ) : null}
                </Fragment>
              );
            })}
            {users.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-sm text-ink-500">
                  Nenhuma conta encontrada.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

function Detail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-xs text-ink-500">{label}</dt>
      <dd className="text-ink-800">{children}</dd>
    </div>
  );
}
