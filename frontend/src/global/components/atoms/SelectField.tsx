import type { ComponentProps } from "react";

export function SelectField({
  className = "",
  ...props
}: ComponentProps<"select">) {
  return (
    <select
      className={`w-full min-w-0 rounded-md border border-zinc-300 bg-white px-2 py-1.5 text-sm disabled:opacity-60 ${className}`}
      {...props}
    />
  );
}
