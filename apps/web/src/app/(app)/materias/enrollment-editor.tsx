"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import { slugifySubject } from "@respondeaki/core";

import { SubjectSelect, type SubjectChoice } from "@/components/subject-select";
import { Alert } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { Label } from "@/components/ui/form";
import type { EnrolledSubject } from "@/server/enrollments";

export function EnrollmentEditor({
  term,
  enrolled,
  subjects,
  withClasses,
}: {
  term: string;
  enrolled: EnrolledSubject[];
  subjects: SubjectChoice[];
  /** Ids das matérias com aula na grade. */
  withClasses: string[];
}) {
  const router = useRouter();
  const [subjectId, setSubjectId] = useState("");
  const [addingSubject, setAddingSubject] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // pelo nome: a mesma matéria pode existir em vários cursos
  const taken = new Set(enrolled.map((item) => slugifySubject(item.name)));
  const available = subjects.filter(
    (item) => !taken.has(slugifySubject(item.name)),
  );

  async function save(method: "POST" | "DELETE", id: string) {
    setPending(true);
    setError(null);

    try {
      const response = await fetch("/api/enrollments", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subjectId: id, term }),
      });
      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(data?.error ?? "Não foi possível salvar.");
      }
      setSubjectId("");
      router.refresh();
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Erro inesperado.",
      );
    } finally {
      setPending(false);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (subjectId) void save("POST", subjectId);
  }

  return (
    <div className="space-y-5">
      {error ? <Alert tone="error">{error}</Alert> : null}

      {enrolled.length > 0 ? (
        <ul className="divide-y divide-ink-100">
          {enrolled.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between gap-3 py-2.5"
            >
              <span className="min-w-0 break-words text-sm font-medium text-ink-900">
                {item.name}
              </span>
              <ConfirmButton
                size="sm"
                variant="ghost"
                className="shrink-0"
                disabled={pending}
                aria-label={`Tirar ${item.name} de ${term}`}
                confirmLabel={
                  withClasses.includes(item.id)
                    ? "Tirar com as aulas?"
                    : "Tirar mesmo?"
                }
                onConfirm={() => void save("DELETE", item.id)}
              >
                Tirar
              </ConfirmButton>
            </li>
          ))}
        </ul>
      ) : null}

      <form onSubmit={submit}>
        <Label htmlFor="enrollment-subject">Adicionar matéria</Label>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
          <div className="min-w-0 flex-1">
            <SubjectSelect
              // recomeça a lista depois de cada mudança
              key={enrolled.map((item) => item.id).join()}
              id="enrollment-subject"
              subjects={available}
              value={subjectId}
              onChange={setSubjectId}
              onAddingChange={setAddingSubject}
              placeholder="Selecione a matéria"
            />
          </div>
          <Button
            type="submit"
            disabled={pending || addingSubject || !subjectId}
          >
            {pending ? "Salvando..." : "Adicionar"}
          </Button>
        </div>
      </form>
    </div>
  );
}
