"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { shareLink } from "@/lib/native-share";

function ShareIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <path d="m8.6 13.5 6.8 4" />
      <path d="m15.4 6.5-6.8 4" />
    </svg>
  );
}

export function ShareLinkButton({
  path,
  title,
  text,
  label = "Compartilhar",
  variant = "ghost",
  size = "sm",
  className,
}: {
  path: string;
  title?: string;
  text?: string;
  label?: string;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function handleClick() {
    const url = `${window.location.origin}${path.startsWith("/") ? path : `/${path}`}`;
    try {
      const result = await shareLink({ title, text, url });
      if (result === "copied") {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // falha silenciosa se nem share nem clipboard estiverem disponíveis
    }
  }

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      className={className}
      onClick={() => void handleClick()}
    >
      <ShareIcon />
      {copied ? "Link copiado!" : label}
    </Button>
  );
}
