"use client";

import { useFormStatus } from "react-dom";

import { googleSignInAction } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";

/** "G" oficial do Google, nas cores da marca. */
function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-4 shrink-0">
      <path
        fill="#4285F4"
        d="M23.06 12.25c0-.85-.08-1.67-.22-2.45H12v4.63h6.2a5.3 5.3 0 0 1-2.3 3.48v2.9h3.72c2.18-2 3.44-4.96 3.44-8.56Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.1 0 5.7-1.03 7.6-2.79l-3.72-2.9c-1.03.7-2.35 1.11-3.88 1.11-2.98 0-5.5-2.01-6.4-4.72H1.75v2.98A11.99 11.99 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.6 14.7a7.2 7.2 0 0 1 0-4.6V7.12H1.75a12 12 0 0 0 0 10.56L5.6 14.7Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.69 0 3.2.58 4.4 1.72l3.3-3.3A11.6 11.6 0 0 0 12 0 11.99 11.99 0 0 0 1.75 7.12L5.6 10.1c.9-2.7 3.42-4.72 6.4-4.72Z"
      />
    </svg>
  );
}

function GoogleSubmit({ label }: { label: string }) {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      variant="secondary"
      size="md"
      className="w-full"
      disabled={pending}
    >
      <GoogleIcon />
      {pending ? "Abrindo o Google..." : label}
    </Button>
  );
}

/**
 * Precisa ficar FORA do formulário de e-mail/senha: form dentro de form é
 * inválido no HTML. Só é renderizado quando o provider está configurado.
 */
export function GoogleButton({
  redirectTo,
  label = "Continuar com Google",
}: {
  redirectTo?: string;
  label?: string;
}) {
  return (
    <form action={googleSignInAction}>
      {redirectTo ? (
        <input type="hidden" name="redirectTo" value={redirectTo} />
      ) : null}
      <GoogleSubmit label={label} />
    </form>
  );
}
