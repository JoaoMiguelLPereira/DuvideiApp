"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";

import { MAX_GROUP_DESCRIPTION, MAX_GROUP_NAME } from "@respondeaki/core";

import { Alert } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { Input, Label, Select, Textarea } from "@/components/ui/form";
import { messageOf, sendJson } from "@/lib/send-json";

export function InviteBox({
  groupId,
  groupName,
  code,
  isOwner,
}: {
  groupId: string;
  groupName: string;
  code: string;
  isOwner: boolean;
}) {
  const router = useRouter();
  const [origin, setOrigin] = useState("");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  useEffect(() => setOrigin(window.location.origin), []);
  const link = `${origin}/grupos/convite/${code}`;

  async function copy() {
    try {
      if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
        await navigator.share({ title: groupName, text: `Entra no grupo de estudo "${groupName}" no Fokar:`, url: link });
        return;
      }
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // a pessoa cancelou o compartilhamento: nada a fazer
    }
  }

  async function regenerate() {
    setPending(true);
    setError(null);
    try {
      await sendJson(`/api/groups/${groupId}/invite`, "POST");
      router.refresh();
    } catch (requestError) {
      setError(messageOf(requestError));
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="space-y-3">
      {error ? <Alert tone="error">{error}</Alert> : null}
      <Input readOnly value={link} aria-label="Link do convite" onFocus={(event) => event.currentTarget.select()} />
      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={() => void copy()}>
          {copied ? "Link copiado!" : "Copiar link"}
        </Button>
        {isOwner ? (
          <ConfirmButton
            size="sm"
            variant="ghost"
            disabled={pending}
            confirmLabel="O link antigo para de funcionar. Trocar?"
            onConfirm={() => void regenerate()}
          >
            Trocar link
          </ConfirmButton>
        ) : null}
      </div>
      <p className="text-xs text-ink-400">Código: <span className="font-mono">{code}</span></p>
    </div>
  );
}

export function MemberActions({
  groupId,
  memberId,
  memberName,
}: {
  groupId: string;
  memberId: string;
  memberName: string;
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function remove() {
    setPending(true);
    try {
      await sendJson(`/api/groups/${groupId}/members/${memberId}`, "DELETE");
      router.refresh();
    } catch {
      setPending(false);
    }
  }

  return (
    <ConfirmButton
      size="xs"
      variant="ghost"
      disabled={pending}
      aria-label={`Tirar ${memberName} do grupo`}
      confirmLabel={`Tirar ${memberName}?`}
      onConfirm={() => void remove()}
    >
      Tirar
    </ConfirmButton>
  );
}

export function GroupSettings({
  group,
  isOwner,
  shareStudyTime,
  memberCount,
  subjects,
}: {
  group: { id: string; name: string; description: string | null; subjectId: string | null };
  isOwner: boolean;
  shareStudyTime: boolean;
  memberCount: number;
  subjects: { id: string; name: string }[];
}) {
  const router = useRouter();
  const [share, setShare] = useState(shareStudyTime);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(group.name);
  const [description, setDescription] = useState(group.description ?? "");
  const [subjectId, setSubjectId] = useState(group.subjectId ?? "");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function run(url: string, method: string, body?: unknown, then?: () => void) {
    setPending(true);
    setError(null);
    try {
      await sendJson(url, method, body);
      if (then) then();
      else router.refresh();
    } catch (requestError) {
      setError(messageOf(requestError));
    } finally {
      setPending(false);
    }
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void run(
      `/api/groups/${group.id}`,
      "PATCH",
      { name, description: description.trim() || null, subjectId: subjectId || null },
      () => {
        setEditing(false);
        router.refresh();
      },
    );
  }

  return (
    <div className="space-y-4">
      {error ? <Alert tone="error">{error}</Alert> : null}

      <label className="flex items-start gap-2 text-sm text-ink-700">
        <input
          type="checkbox"
          className="mt-0.5 size-4 accent-[var(--series-1)]"
          checked={share}
          disabled={pending}
          onChange={(event) => {
            const next = event.target.checked;
            setShare(next);
            void run(`/api/groups/${group.id}/share`, "PATCH", { share: next });
          }}
        />
        <span>
          Mostrar meu tempo de estudo no grupo
          <span className="block text-xs text-ink-400">Desligado, você some do ranking e do &quot;estudando agora&quot;.</span>
        </span>
      </label>

      {isOwner && editing ? (
        <form onSubmit={save} className="space-y-3 rounded-xl bg-ink-50 p-3 ring-1 ring-ink-200/70">
          <div>
            <Label htmlFor="edit-group-name">Nome</Label>
            <Input id="edit-group-name" required minLength={3} maxLength={MAX_GROUP_NAME} value={name} onChange={(event) => setName(event.target.value)} />
          </div>
          <div>
            <Label htmlFor="edit-group-subject">Matéria</Label>
            <Select id="edit-group-subject" value={subjectId} onChange={(event) => setSubjectId(event.target.value)}>
              <option value="">Várias / nenhuma</option>
              {subjects.map((subject) => (
                <option key={subject.id} value={subject.id}>
                  {subject.name}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Label htmlFor="edit-group-description">Descrição</Label>
            <Textarea
              id="edit-group-description"
              maxLength={MAX_GROUP_DESCRIPTION}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <Button type="submit" size="sm" disabled={pending}>
              Salvar
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setEditing(false)}>
              Cancelar
            </Button>
          </div>
        </form>
      ) : null}

      <div className="flex flex-wrap gap-2">
        {isOwner && !editing ? (
          <Button size="sm" variant="secondary" onClick={() => setEditing(true)}>
            Editar grupo
          </Button>
        ) : null}
        <ConfirmButton
          size="sm"
          variant="ghost"
          disabled={pending}
          confirmLabel={
            isOwner && memberCount === 1 ? "Você é o único: o grupo será apagado. Sair?" : "Sair do grupo?"
          }
          onConfirm={() => void run(`/api/groups/${group.id}/leave`, "POST", undefined, () => router.push("/grupos"))}
        >
          Sair do grupo
        </ConfirmButton>
        {isOwner ? (
          <ConfirmButton
            size="sm"
            variant="ghost"
            disabled={pending}
            confirmLabel="Apagar o grupo e o mural para todos?"
            onConfirm={() => void run(`/api/groups/${group.id}`, "DELETE", undefined, () => router.push("/grupos"))}
          >
            Apagar grupo
          </ConfirmButton>
        ) : null}
      </div>
      {isOwner && memberCount > 1 ? (
        <p className="text-xs text-ink-400">Se você sair, quem entrou primeiro depois de você vira o dono.</p>
      ) : null}
    </div>
  );
}
