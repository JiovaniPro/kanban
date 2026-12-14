import type { CSSProperties } from "react";

// teintes choisies loin du vert « terminé » et de l'ambre « en cours »
const HUES = [10, 300, 340, 200, 250, 160];
const SIZES = { sm: "size-5 text-[9px]", md: "size-7 text-[11px]" };
const SHAPE = "flex shrink-0 items-center justify-center rounded-full";

type Props = { name?: string; size?: keyof typeof SIZES };

export function Avatar({ name, size = "sm" }: Props) {
  if (!name) {
    return (
      <span
        aria-hidden
        className={`${SHAPE} ${SIZES[size]} border border-dashed border-line-strong text-muted`}
      >
        <svg viewBox="0 0 12 12" className="size-3" fill="currentColor">
          <circle cx="6" cy="4" r="2" />
          <path d="M2.5 10.5a3.5 3.5 0 0 1 7 0z" />
        </svg>
      </span>
    );
  }

  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  // même personne, même couleur, à chaque fois
  const hue =
    HUES[
      [...name].reduce((sum, char) => sum + char.charCodeAt(0), 0) % HUES.length
    ];

  return (
    <span
      aria-hidden
      style={{ "--hue": hue } as CSSProperties}
      className={`${SHAPE} ${SIZES[size]} bg-[oklch(0.93_0.045_var(--hue))] font-semibold text-[oklch(0.42_0.12_var(--hue))]`}
    >
      {initials}
    </span>
  );
}
