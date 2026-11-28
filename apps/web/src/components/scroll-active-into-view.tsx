"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Numa faixa que rola de lado (as áreas, no celular), leva o item da página
 * atual (`aria-current="page"`) para o meio, sem mexer na rolagem da página.
 */
export function ScrollActiveIntoView({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const strip = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = strip.current;
    const active = list?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!list || !active || list.scrollWidth <= list.clientWidth) return;
    // a faixa é `relative`: offsetLeft já é medido a partir dela
    const left = active.offsetLeft - (list.clientWidth - active.offsetWidth) / 2;
    list.scrollLeft = Math.max(0, left);
  });

  return (
    <ul ref={strip} className={className}>
      {children}
    </ul>
  );
}
