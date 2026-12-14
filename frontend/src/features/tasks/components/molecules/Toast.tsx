import { useEffect } from "react";
import { CheckIcon } from "../atoms/icons";

type Props = { message: string | null; onDone: () => void };

// la zone reste montée pour que les lecteurs d'écran annoncent le message
export function Toast({ message, onDone }: Props) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onDone, 3000);
    return () => clearTimeout(timer);
  }, [message, onDone]);

  return (
    <div
      role="status"
      className="pointer-events-none fixed inset-x-4 bottom-5 z-30 flex justify-center sm:right-6 sm:left-auto sm:justify-end"
    >
      {message && (
        <p className="flex items-center gap-2.5 rounded-xl bg-ink py-2.5 pr-4 pl-3 text-[13px] font-medium text-white shadow-dialog motion-safe:animate-rise">
          <span className="flex size-5 items-center justify-center rounded-full bg-lime text-ink">
            <CheckIcon className="size-3" strokeWidth={2.5} />
          </span>
          {message}
        </p>
      )}
    </div>
  );
}
