import { useEffect, useId, useRef, useState } from "react";
import type { ReactNode } from "react";

type Props = { title: string; onClose: () => void; children: ReactNode };

// <dialog> natif : piège du focus et touche Échap gérés par le navigateur.
export function Modal({ title, onClose, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  // Lu au premier rendu, avant que la modale ne prenne le focus.
  const [opener] = useState(() => document.activeElement as HTMLElement);

  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
    // Démonter un <dialog> ouvert ne rend pas le focus tout seul.
    return () => opener.focus();
  }, [opener]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-xl p-5 shadow-xl backdrop:bg-black/40"
    >
      <h2 id={titleId} className="mb-4 text-lg font-semibold">
        {title}
      </h2>
      {children}
    </dialog>
  );
}
