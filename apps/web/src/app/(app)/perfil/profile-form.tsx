"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import { Alert } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label, Select, Textarea } from "@/components/ui/form";

type Institution = { id: string; name: string; courses: { id: string; name: string }[] };

export function ProfileForm({
  initial,
  institutions,
}: {
  initial: { bio: string | null; institutionId: string | null; courseId: string | null };
  institutions: Institution[];
}) {
  const router = useRouter();
  const [bio, setBio] = useState(initial.bio ?? "");
  const [institutionId, setInstitutionId] = useState(initial.institutionId ?? "");
  const [courseId, setCourseId] = useState(initial.courseId ?? "");
  const [pending, setPending] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const courses =
    institutions.find((institution) => institution.id === institutionId)
      ?.courses ?? [];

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
          institutionId: institutionId || null,
          courseId: courseId || null,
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

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="institutionId">Faculdade</Label>
          <Select
            id="institutionId"
            value={institutionId}
            onChange={(event) => {
              setInstitutionId(event.target.value);
              setCourseId("");
            }}
          >
            <option value="">Não informar</option>
            {institutions.map((institution) => (
              <option key={institution.id} value={institution.id}>
                {institution.name}
              </option>
            ))}
          </Select>
        </div>

        <div>
          <Label htmlFor="courseId">Curso</Label>
          <Select
            id="courseId"
            value={courseId}
            disabled={!institutionId}
            onChange={(event) => setCourseId(event.target.value)}
          >
            <option value="">{institutionId ? "Selecione o curso" : "Escolha a faculdade antes"}</option>
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.name}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <Button type="submit" disabled={pending}>
        {pending ? "Salvando..." : "Salvar perfil"}
      </Button>
    </form>
  );
}
