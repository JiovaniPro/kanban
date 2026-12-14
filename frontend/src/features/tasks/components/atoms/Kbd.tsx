import type { ReactNode } from "react";

// touche de raccourci clavier, affichée à côté d'une action
export function Kbd({
  children,
  tone = "light",
}: {
  children: ReactNode;
  tone?: "light" | "dark";
}) {
  return (
    <kbd
      aria-hidden
      className={`hidden h-5 min-w-5 items-center justify-center rounded-[5px] px-1 font-sans text-[11px] leading-none font-medium pointer-fine:inline-flex ${
        tone === "dark"
          ? "bg-white/15 text-white/75"
          : "border border-line bg-surface text-muted"
      }`}
    >
      {children}
    </kbd>
  );
}
