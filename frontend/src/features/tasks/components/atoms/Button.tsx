import type { ComponentProps } from "react";

const VARIANTS = {
  primary: "bg-indigo-600 text-white hover:bg-indigo-700",
  secondary: "border border-zinc-300 bg-white text-zinc-800 hover:bg-zinc-100",
  danger: "bg-red-600 text-white hover:bg-red-700",
};

type Props = ComponentProps<"button"> & { variant?: keyof typeof VARIANTS };

export function Button({
  variant = "secondary",
  className = "",
  ...props
}: Props) {
  return (
    <button
      type="button"
      className={`rounded-md px-3 py-1.5 text-sm font-medium disabled:opacity-60 ${VARIANTS[variant]} ${className}`}
      {...props}
    />
  );
}
