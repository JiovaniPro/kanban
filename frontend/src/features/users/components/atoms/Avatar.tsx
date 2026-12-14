/** Initiales de l'utilisateur ; `?` quand personne n'est assigné. */
export function Avatar({ name }: { name?: string }) {
  const initials = name
    ?.split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <span
      aria-hidden
      className="flex size-7 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-semibold text-indigo-800"
    >
      {initials ?? "?"}
    </span>
  );
}
