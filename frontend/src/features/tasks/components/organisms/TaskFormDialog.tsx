import { useState } from "react";
import type { FormEvent } from "react";
import { UserSelect } from "@/features/users/components/molecules/UserSelect";
import type { User } from "@/features/users/types/user";
import { SelectField } from "@/global/components/atoms/SelectField";
import { TASK_PRIORITIES, TASK_STATUSES } from "../../types/task";
import type {
  Task,
  TaskInput,
  TaskPriority,
  TaskStatus,
} from "../../types/task";
import { PRIORITY_LABELS, STATUS_LABELS } from "../../utils/labels";
import { Button } from "../atoms/Button";
import { AlertIcon, PencilIcon, PlusIcon } from "../atoms/icons";
import { Kbd } from "../atoms/Kbd";
import { PriorityIcon } from "../atoms/PriorityBadge";
import { StatusIcon } from "../atoms/StatusIcon";
import { Modal } from "../molecules/Modal";

type Props = {
  // absente en création
  task?: Task;
  // statut proposé selon la colonne d'où l'on crée
  initialStatus?: TaskStatus;
  users: User[];
  onSubmit: (input: TaskInput) => Promise<void>;
  onClose: () => void;
};

const FIELD =
  "-mx-2 block w-[calc(100%+1rem)] rounded-lg px-2 py-1.5 transition-colors duration-150 placeholder:text-muted hover:bg-surface focus-visible:bg-surface focus-visible:outline-none aria-invalid:bg-danger-soft";

export function TaskFormDialog({
  task,
  initialStatus,
  users,
  onSubmit,
  onClose,
}: Props) {
  const [title, setTitle] = useState(task?.title ?? "");
  const [description, setDescription] = useState(task?.description ?? "");
  const [status, setStatus] = useState<TaskStatus>(
    task?.status ?? initialStatus ?? "TODO",
  );
  const [priority, setPriority] = useState<TaskPriority>(
    task?.priority ?? "MEDIUM",
  );
  const [assigneeId, setAssigneeId] = useState(task?.assigneeId ?? null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const modifier = /Mac|iPhone|iPad/.test(navigator.userAgent) ? "⌘" : "Ctrl";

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
      icon={
        <span className="flex size-8 items-center justify-center rounded-lg bg-lime text-ink">
          {task ? (
            <PencilIcon className="size-3.5" />
          ) : (
            <PlusIcon className="size-4" strokeWidth={2} />
          )}
        </span>
      }
      onClose={onClose}
    >
      <form
        onSubmit={submit}
        onKeyDown={(event) => {
          // Ctrl+Entrée valide depuis n'importe quel champ, même la description
          if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
            event.preventDefault();
            event.currentTarget.requestSubmit();
          }
        }}
        noValidate
      >
        <input
          aria-label="Titre"
          aria-invalid={Boolean(error) && !title.trim()}
          placeholder="Titre de la tâche"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          className={`${FIELD} text-lg font-semibold`}
        />
        <textarea
          aria-label="Description"
          placeholder="Ajouter une description…"
          rows={4}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          className={`${FIELD} mt-1 resize-none text-sm leading-relaxed pointer-coarse:text-base`}
        />

        <div className="mt-3 flex flex-wrap gap-1.5">
          <SelectField
            aria-label="Statut"
            leading={<StatusIcon status={status} />}
            value={status}
            onChange={(event) => setStatus(event.target.value as TaskStatus)}
          >
            {TASK_STATUSES.map((value) => (
              <option key={value} value={value}>
                {STATUS_LABELS[value]}
              </option>
            ))}
          </SelectField>
          <SelectField
            aria-label="Priorité"
            leading={
              <span
                className={priority === "HIGH" ? "text-high" : "text-muted"}
              >
                <PriorityIcon priority={priority} />
              </span>
            }
            value={priority}
            onChange={(event) =>
              setPriority(event.target.value as TaskPriority)
            }
          >
            {TASK_PRIORITIES.map((value) => (
              <option key={value} value={value}>
                Priorité {PRIORITY_LABELS[value].toLowerCase()}
              </option>
            ))}
          </SelectField>
          <UserSelect
            aria-label="Assigné à"
            users={users}
            value={assigneeId}
            emptyLabel="Non assignée"
            onChange={setAssigneeId}
          />
        </div>

        {error && (
          <p
            role="alert"
            className="mt-3 flex items-center gap-1.5 text-[13px] text-danger-ink"
          >
            <AlertIcon className="size-3.5" />
            {error}
          </p>
        )}

        <div className="-mx-5 mt-5 flex items-center justify-end gap-2 border-t border-line px-5 pt-4">
          <p
            aria-hidden
            className="mr-auto hidden items-center gap-1 text-xs text-muted pointer-fine:flex"
          >
            <Kbd>{modifier}</Kbd>
            <Kbd>↵</Kbd>
            <span className="ml-1">pour {task ? "enregistrer" : "créer"}</span>
          </p>
          <Button variant="ghost" onClick={onClose}>
            Annuler
          </Button>
          <Button type="submit" variant="primary" disabled={isSubmitting}>
            {isSubmitting ? "Enregistrement…" : task ? "Enregistrer" : "Créer"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
