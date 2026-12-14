import type { ComponentProps, ReactNode } from "react";

type Props = ComponentProps<"select"> & { leading?: ReactNode };

// la liste reste native (clavier, mobile), seule la pastille est dessinée
export function SelectField({ leading, className = "", ...props }: Props) {
  return (
    <span
      className={`relative inline-flex max-w-full min-w-0 items-center ${className}`}
    >
      {leading && (
        <span className="pointer-events-none absolute left-1.5 flex size-5 items-center justify-center">
          {leading}
        </span>
      )}
      <select
        className={`field-sizing-content h-8 max-w-full min-w-0 cursor-pointer appearance-none truncate rounded-lg border border-line bg-canvas pr-7 text-[13px] text-ink shadow-card transition-colors duration-150 hover:border-line-strong hover:bg-surface disabled:cursor-wait disabled:opacity-60 pointer-coarse:h-10 pointer-coarse:text-base ${leading ? "pl-8" : "pl-3"}`}
        {...props}
      />
      <svg
        aria-hidden
        viewBox="0 0 12 12"
        className="pointer-events-none absolute right-2.5 size-3 text-muted"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m3 4.5 3 3 3-3" />
      </svg>
    </span>
  );
}
