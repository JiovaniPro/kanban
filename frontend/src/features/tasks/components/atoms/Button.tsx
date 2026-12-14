import type { ComponentProps } from "react";

const VARIANTS = {
  primary: "bg-ink text-white shadow-button hover:bg-ink-hover",
  secondary:
    "border border-line bg-canvas text-ink shadow-card hover:border-line-strong hover:bg-surface",
  ghost: "text-muted hover:bg-ink/6 hover:text-ink",
  "ghost-danger": "text-muted hover:bg-danger-soft hover:text-danger-ink",
  danger: "bg-danger text-white shadow-button hover:brightness-95",
};

const SIZES = {
  md: "h-8 px-3 text-[13px] pointer-coarse:h-10",
  icon: "size-7 pointer-coarse:size-9",
};

type Props = ComponentProps<"button"> & {
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
};

// bouton de l'app, en plusieurs styles et deux tailles
export function Button({
  variant = "secondary",
  size = "md",
  className = "",
  ...props
}: Props) {
  return (
    <button
      type="button"
      className={`inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg font-medium whitespace-nowrap transition duration-150 ease-snap select-none motion-safe:active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 ${SIZES[size]} ${VARIANTS[variant]} ${className}`}
      {...props}
    />
  );
}
