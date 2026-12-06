"use client";

import { useState, type KeyboardEvent } from "react";

import { MAX_SUBJECT_NAME, uniqueSubjects } from "@respondeaki/core";

import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/form";
import { cn } from "@/lib/utils";

export type SubjectChoice = {
  id: string;
  name: string;
  /** Puxada pelo usuário no período atual. */
  mine?: boolean;
};

function renderOption(subject: SubjectChoice) {
  return (
    <option key={subject.id} value={subject.id}>
      {subject.name}
    </option>
  );
}

/** Seletor de matéria que também deixa o usuário cadastrar uma que falta. */
export function SubjectSelect({
  id,
  subjects,
  value,
  onChange,
  onAddingChange,
  placeholder,
  dark = false,
}: {
  id?: string;
  subjects: SubjectChoice[];
  value: string;
  onChange: (subjectId: string) => void;
  /** Avisa quando há uma matéria sendo digitada (ainda não adicionada). */
  onAddingChange?: (adding: boolean) => void;
  placeholder: string;
  /** Para usar sobre fundo escuro. */
  dark?: boolean;
}) {
  const [added, setAdded] = useState<SubjectChoice[]>([]);
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fieldClassName = dark
    ? "border-white/15 bg-white/10 text-white"
    : undefined;

  const options = uniqueSubjects([...subjects, ...added], value);
  const mine = options.filter((subject) => subject.mine);
  const others = options.filter((subject) => !subject.mine);

  function toggleAdding(next: boolean, initialName = "") {
    setAdding(next);
    setName(initialName);
    setError(null);
    onAddingChange?.(next);
  }

  async function add() {
    if (pending) return;
    setPending(true);
    setError(null);

    try {
      const response = await fetch("/api/subjects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      const data = (await response.json().catch(() => null)) as
        | (Partial<SubjectChoice> & { error?: string })
        | null;

      if (!response.ok || !data?.id || !data.name) {
        throw new Error(data?.error ?? "Não foi possível adicionar a matéria.");
      }

      const subject: SubjectChoice = { id: data.id, name: data.name };
      setAdded((current) => [
        ...current.filter((item) => item.id !== subject.id),
        subject,
      ]);
      onChange(subject.id);
      toggleAdding(false);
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

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      event.preventDefault(); // não envia o formulário em volta
      void add();
    } else if (event.key === "Escape") {
      toggleAdding(false);
    }
  }

  return (
    <div className="space-y-2">
      <Select
        id={id}
        aria-label={id ? undefined : "Matéria"}
        value={value}
        disabled={pending}
        searchable
        onChange={(event) => {
          if (adding) toggleAdding(false);
          onChange(event.target.value);
        }}
        action={{
          label: (query) =>
            query ? `Adicionar “${query}”` : "Adicionar outra matéria",
          onSelect: (query) => {
            onChange("");
            toggleAdding(true, query.slice(0, MAX_SUBJECT_NAME));
          },
        }}
        className={fieldClassName}
      >
        <option value="">{placeholder}</option>
        {mine.length > 0 ? (
          <>
            <optgroup label="Deste período">{mine.map(renderOption)}</optgroup>
            <optgroup label="Outras matérias">
              {others.map(renderOption)}
            </optgroup>
          </>
        ) : (
          others.map(renderOption)
        )}
      </Select>

      {adding ? (
        <div>
          <div className="flex gap-2">
            <Input
              autoFocus
              aria-label="Nome da nova matéria"
              placeholder="Nome da matéria"
              maxLength={MAX_SUBJECT_NAME}
              value={name}
              disabled={pending}
              onChange={(event) => {
                setName(event.target.value);
                setError(null);
              }}
              onKeyDown={handleKeyDown}
              className={cn("min-w-0 flex-1", fieldClassName)}
            />
            <Button
              variant="secondary"
              disabled={pending || name.trim().length < 2}
              onClick={() => void add()}
            >
              {pending ? "..." : "Adicionar"}
            </Button>
          </div>
          {error ? (
            <p
              role="alert"
              className={cn(
                "mt-1.5 text-sm",
                dark ? "text-red-300" : "text-danger-600",
              )}
            >
              {error}
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
