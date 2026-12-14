import { useState } from "react";
import { Button } from "../atoms/Button";
import { Modal } from "./Modal";

type Props = {
  title: string;
  message: string;
  confirmLabel: string;
  onConfirm: () => Promise<void>;
  onClose: () => void;
};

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
    <Modal title={title} onClose={onClose}>
      <p className="text-sm wrap-break-word text-zinc-600">{message}</p>
      {error && (
        <p role="alert" className="mt-2 text-sm text-red-700">
          {error}
        </p>
      )}
      <div className="mt-5 flex justify-end gap-2">
        <Button onClick={onClose}>Annuler</Button>
        <Button variant="danger" disabled={isSubmitting} onClick={confirm}>
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  );
}
