import { useState } from "react";
import { Button } from "../atoms/Button";
import { AlertIcon, TrashIcon } from "../atoms/icons";
import { Modal } from "./Modal";

type Props = {
  title: string;
  message: string;
  confirmLabel: string;
  onConfirm: () => Promise<void>;
  onClose: () => void;
};

// demande une confirmation, et affiche l'erreur si l'action échoue
export function ConfirmDialog({
  title,
  message,
  confirmLabel,
  onConfirm,
  onClose,
}: Props) {
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const confirm = async () => {
    setIsSubmitting(true);
    try {
      await onConfirm();
      onClose();
    } catch (cause) {
      setError((cause as Error).message);
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      title={title}
      icon={
        <span className="flex size-8 items-center justify-center rounded-lg bg-danger-soft text-danger-ink">
          <TrashIcon />
        </span>
      }
      onClose={onClose}
    >
      <p className="text-sm leading-relaxed wrap-break-word text-muted">
        {message}
      </p>
      {error && (
        <p
          role="alert"
          className="mt-3 flex items-center gap-1.5 text-[13px] text-danger-ink"
        >
          <AlertIcon className="size-3.5" />
          {error}
        </p>
      )}
      <div className="mt-6 flex justify-end gap-2">
        <Button variant="ghost" onClick={onClose}>
          Annuler
        </Button>
        <Button variant="danger" disabled={isSubmitting} onClick={confirm}>
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  );
}
