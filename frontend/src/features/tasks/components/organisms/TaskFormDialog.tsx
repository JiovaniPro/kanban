import { useState } from "react";
import type { FormEvent } from "react";
import { SelectField } from "@/global/components/atoms/SelectField";
import { UserSelect } from "@/features/users/components/molecules/UserSelect";
import type { User } from "@/features/users/types/user";
import { TASK_PRIORITIES, TASK_STATUSES } from "../../types/task";
import type {
  Task,
  TaskInput,
  TaskPriority,
  TaskStatus,
} from "../../types/task";
import { PRIORITY_LABELS, STATUS_LABELS } from "../../utils/labels";
import { Button } from "../atoms/Button";
import { Modal } from "../molecules/Modal";

type Props = {
  /** Absente en création. */
  task?: Task;
  users: User[];
  onSubmit: (input: TaskInput) => Promise<void>;
  onClose: () => void;
};

const FIELD = "block space-y-1 text-sm font-medium";
const INPUT =
  "w-full rounded-md border border-zinc-300 px-3 py-1.5 font-normal";

export function TaskFormDialog({ task, users, onSubmit, onClose }: Props) {
  const [title, setTitle] = useState(task?.title ?? "");
  const [description, setDescription] = useState(task?.description ?? "");
  const [status, setStatus] = useState<TaskStatus>(task?.status ?? "TODO");
  const [priority, setPriority] = useState<TaskPriority>(
    task?.priority ?? "MEDIUM",
  );
  const [assigneeId, setAssigneeId] = useState(task?.assigneeId ?? null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!title.trim()) return setError("Le titre est obligatoire.");

    setError(null);
    setIsSubmitting(true);
    try {
      await onSubmit({
        title: title.trim(),
        description: description.trim() || null,
        status,
        priority,
        assigneeId,
      });
      onClose();
    } catch (cause) {
      setError((cause as Error).message);
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      title={task ? "Modifier la tâche" : "Nouvelle tâche"}
      onClose={onClose}
    >
      <form onSubmit={submit} noValidate className="space-y-3">
        <label className={FIELD}>
          Titre
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className={INPUT}
          />
        </label>
        <label className={FIELD}>
          Description (optionnelle)
          <textarea
            rows={3}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            className={INPUT}
          />
        </label>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className={FIELD}>
            Statut
            <SelectField
              value={status}
              onChange={(event) => setStatus(event.target.value as TaskStatus)}
            >
              {TASK_STATUSES.map((value) => (
                <option key={value} value={value}>
                  {STATUS_LABELS[value]}
                </option>
              ))}
            </SelectField>
          </label>
          <label className={FIELD}>
            Priorité
            <SelectField
              value={priority}
              onChange={(event) =>
                setPriority(event.target.value as TaskPriority)
              }
            >
              {TASK_PRIORITIES.map((value) => (
                <option key={value} value={value}>
                  {PRIORITY_LABELS[value]}
                </option>
              ))}
            </SelectField>
          </label>
        </div>
        <label className={FIELD}>
          Assigné à
          <UserSelect
            users={users}
            value={assigneeId}
            emptyLabel="Personne"
            onChange={setAssigneeId}
          />
        </label>

        {error && (
          <p role="alert" className="text-sm text-red-700">
            {error}
          </p>
        )}

        <div className="flex justify-end gap-2 pt-2">
          <Button onClick={onClose}>Annuler</Button>
          <Button type="submit" variant="primary" disabled={isSubmitting}>
            {task ? "Enregistrer" : "Créer"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
