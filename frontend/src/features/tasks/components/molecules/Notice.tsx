import type { ReactNode } from "react";
import { AlertIcon } from "../atoms/icons";

// bandeau d'erreur, avec un bouton d'action en option
export function Notice({
  children,
  action,
}: {
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div
      role="alert"
      className="flex min-h-11 items-center gap-2.5 rounded-xl border border-danger/15 bg-danger-soft py-1.5 pr-1.5 pl-3 text-[13px] text-danger-ink motion-safe:animate-rise"
    >
      <AlertIcon />
      <p className="min-w-0 flex-1">{children}</p>
      {action}
    </div>
  );
}
