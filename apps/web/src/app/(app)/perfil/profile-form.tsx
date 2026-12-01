"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import {
  engineeringCourses,
  engineeringInstitutions,
  institutionLabel,
} from "@respondeaki/core/engineering";

import { Alert } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Combobox } from "@/components/ui/combobox";
import { FieldHint, Input, Label, Textarea } from "@/components/ui/form";

type Choice = { slug: string; name: string };

const institutionOptions = engineeringInstitutions.map((item) => ({
  value: item.slug,
  label: institutionLabel(item),
}));

const courseOptions = engineeringCourses.map((item) => ({
  value: item.slug,
  label: item.name,
}));

export function ProfileForm({
  initial,
}: {
  initial: {
    bio: string | null;
    instagram: string | null;
    institution: Choice | null;
    course: Choice | null;
  };
}) {
  const router = useRouter();
  const [bio, setBio] = useState(initial.bio ?? "");
  const [instagram, setInstagram] = useState(initial.instagram ?? "");
  const initialInstitution = initial.institution?.slug ?? "";
  const initialCourse = initial.course?.slug ?? "";
  const [institution, setInstitution] = useState(initialInstitution);
  const [course, setCourse] = useState(initialCourse);
  const [pending, setPending] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setSaved(false);
    setError(null);

    try {
      const response = await fetch("/api/me/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bio: bio.trim() || null,
          instagram: instagram.trim() || null,
          // só o que mudou: um valor antigo, fora do catálogo, fica como está
          ...(institution !== initialInstitution
            ? { institution: institution || null, course: course || null }
            : course !== initialCourse
              ? { course: course || null }
              : {}),
        }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(data?.error ?? "Não foi possível salvar.");
      }

      setSaved(true);
      router.refresh();
    } catch (submitError) {
      setError(
        submitError instanceof Error ? submitError.message : "Erro inesperado.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      {saved ? <Alert tone="success">Perfil atualizado.</Alert> : null}
      {error ? <Alert tone="error">{error}</Alert> : null}

      <div>
        <Label htmlFor="bio">Bio</Label>
        <Textarea
          id="bio"
          value={bio}
          maxLength={300}
          onChange={(event) => setBio(event.target.value)}
          placeholder="Um pouco sobre você, seu curso, o que está estudando..."
        />
      </div>

      <div>
        <Label htmlFor="instagram">Instagram</Label>
        <div className="relative">
          <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm text-ink-400">
            @
          </span>
          <Input
            id="instagram"
            value={instagram}
            maxLength={100}
            autoComplete="off"
            spellCheck={false}
            onChange={(event) => setInstagram(event.target.value)}
            placeholder="seu.usuario"
            className="pl-7"
          />
        </div>
        <FieldHint>
          Pode colar o link do perfil também. Aparece como link na sua página
          pública.
        </FieldHint>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="institution">Faculdade</Label>
          <Combobox
            id="institution"
            options={institutionOptions}
            value={institution}
            fallbackLabel={initial.institution?.name}
            placeholder="Busque por nome ou sigla"
            onChange={(next) => {
              if (next !== institution && !next) setCourse("");
              setInstitution(next);
            }}
          />
        </div>

        <div>
          <Label htmlFor="course">Curso</Label>
          <Combobox
            id="course"
            options={courseOptions}
            value={course}
            fallbackLabel={initial.course?.name}
            disabled={!institution}
            placeholder={
              institution ? "Busque o curso" : "Escolha a faculdade antes"
            }
            onChange={setCourse}
          />
        </div>
      </div>

      <Button type="submit" disabled={pending}>
        {pending ? "Salvando..." : "Salvar perfil"}
      </Button>
    </form>
  );
}
