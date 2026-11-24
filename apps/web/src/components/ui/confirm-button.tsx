"use client";

import { useEffect, useState, type ComponentProps } from "react";

import { Button } from "@/components/ui/button";

/**
 * Botão que pede um segundo clique antes de agir. Substitui `window.confirm`,
 * que alguns navegadores embutidos bloqueiam sem avisar.
 */
export function ConfirmButton({
  onConfirm,
  confirmLabel,
  children,
  variant,
  disabled,
  ...props
}: Omit<ComponentProps<typeof Button>, "onClick" | "onBlur"> & {
  onConfirm: () => void;
  confirmLabel: string;
}) {
  const [armed, setArmed] = useState(false);

  // sem o segundo clique, volta ao normal sozinho
  useEffect(() => {
    if (!armed) return;
    const timeout = setTimeout(() => setArmed(false), 5000);
    return () => clearTimeout(timeout);
  }, [armed]);

  return (
    <Button
      {...props}
      disabled={disabled}
      variant={armed ? "danger" : variant}
      // o rótulo fixo esconderia de leitores de tela o pedido de confirmação
      aria-label={armed ? confirmLabel : props["aria-label"]}
      onBlur={() => setArmed(false)}
      onClick={() => {
        if (armed) {
          setArmed(false);
          onConfirm();
        } else {
          setArmed(true);
        }
      }}
    >
      {armed ? confirmLabel : children}
    </Button>
  );
}
