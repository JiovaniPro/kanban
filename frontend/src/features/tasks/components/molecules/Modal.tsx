import { useEffect, useId, useRef, useState } from "react";
import type { ReactNode } from "react";
import { XIcon } from "../atoms/icons";

type Props = {
  title: string;
  icon?: ReactNode;
  onClose: () => void;
  children: ReactNode;
};

// <dialog> natif : focus piégé et touche Échap gérés par le navigateur
export function Modal({ title, icon, onClose, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  // à lire avant que la modale prenne le focus
  const [opener] = useState(() => document.activeElement as HTMLElement);

  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
    // fermer un <dialog> en le démontant ne rend pas le focus tout seul
    return () => opener.focus();
  }, [opener]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      className="mx-auto mt-[12vh] mb-auto max-h-[80vh] w-[calc(100%-2rem)] max-w-lg rounded-2xl border border-line bg-canvas p-5 text-ink shadow-dialog backdrop:bg-ink/30 backdrop:backdrop-blur-[2px] motion-safe:open:animate-pop"
    >
      <div className="mb-4 flex items-center gap-3 pr-8">
        {icon}
        <h2 id={titleId} className="text-[15px] font-semibold">
          {title}
        </h2>
      </div>
      {children}
      {/* en dernier dans le DOM pour ne pas voler le focus au premier champ */}
      <button
        type="button"
        aria-label="Fermer"
        onClick={() => ref.current?.close()}
        className="absolute top-4 right-4 flex size-7 cursor-pointer items-center justify-center rounded-lg text-muted transition-colors hover:bg-ink/6 hover:text-ink"
      >
        <XIcon />
      </button>
    </dialog>
  );
}
