import { cn } from "@/lib/utils";

/** Foto do usuário, ou as iniciais quando não há foto. */
export function Avatar({
  src,
  name,
  className,
}: {
  src: string | null;
  name: string;
  className?: string;
}) {
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={`Foto de ${name}`}
        className={cn("shrink-0 bg-ink-100 object-cover", className)}
      />
    );
  }

  const initials = name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div
      aria-hidden
      className={cn(
        "grid shrink-0 place-items-center bg-brand-600 font-bold text-white",
        className,
      )}
    >
      {initials}
    </div>
  );
}
