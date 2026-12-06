"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import { MAX_GROUP_DESCRIPTION, MAX_GROUP_NAME } from "@respondeaki/core";

import { Alert } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/form";
import { messageOf, sendJson } from "@/lib/send-json";

export function CreateGroupForm({ subjects }: { subjects: { id: string; name: string }[] }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);
    try {
      const group = await sendJson<{ id: string }>("/api/groups", "POST", {
        name,
        description: description.trim() || null,
        subjectId: subjectId || null,
      });
      router.push(`/grupos/${group.id}`);
    } catch (requestError) {
      setError(messageOf(requestError));
      setPending(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      {error ? <Alert tone="error">{error}</Alert> : null}
      <div>
        <Label htmlFor="group-name">Nome</Label>
        <Input
          id="group-name"
          required
          minLength={3}
          maxLength={MAX_GROUP_NAME}
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Ex.: Cálculo 3 sem sofrimento"
        />
      </div>
      <div>
        <Label htmlFor="group-subject">Matéria (opcional)</Label>
        <Select id="group-subject" value={subjectId} onChange={(event) => setSubjectId(event.target.value)}>
          <option value="">Várias / nenhuma</option>
          {subjects.map((subject) => (
            <option key={subject.id} value={subject.id}>
              {subject.name}
            </option>
          ))}
        </Select>
      </div>
      <div>
        <Label htmlFor="group-description">Descrição (opcional)</Label>
        <Textarea
          id="group-description"
          maxLength={MAX_GROUP_DESCRIPTION}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Objetivo do grupo, dias de encontro..."
        />
      </div>
      <Button type="submit" size="sm" disabled={pending}>
        {pending ? "Criando..." : "Criar grupo"}
      </Button>
    </form>
  );
}

/** Aceita o link inteiro (…/grupos/convite/CODIGO) ou só o código. */
function codeFrom(value: string): string {
  const trimmed = value.trim();
  const match = trimmed.match(/convite\/([A-Za-z0-9]+)/);
  return match?.[1] ?? trimmed;
}

export function JoinGroupForm() {
  const router = useRouter();
  const [value, setValue] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);
    try {
      const group = await sendJson<{ id: string }>("/api/groups/join", "POST", { code: codeFrom(value) });
      router.push(`/grupos/${group.id}`);
    } catch (requestError) {
      setError(messageOf(requestError));
      setPending(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      {error ? <Alert tone="error">{error}</Alert> : null}
      <div>
        <Label htmlFor="group-code">Link ou código do convite</Label>
        <Input
          id="group-code"
          required
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Ex.: Kd8mPq2xRt"
        />
      </div>
      <p className="text-xs text-ink-400">
        Ao entrar, os membros do grupo veem seu nome e quanto você estudou na semana. Dá para esconder seu tempo
        depois, na página do grupo.
      </p>
      <Button type="submit" size="sm" variant="secondary" disabled={pending}>
        {pending ? "Entrando..." : "Entrar"}
      </Button>
    </form>
  );
}
