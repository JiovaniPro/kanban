import { useId, useState } from "react";
import { UserSelect } from "@/features/users/components/molecules/UserSelect";
import type { User } from "@/features/users/types/user";
import { SelectField } from "@/global/components/atoms/SelectField";
import { TASK_STATUSES } from "../../types/task";
import type { Task, TaskStatus } from "../../types/task";
import { TASK_DRAG_TYPE } from "../../utils/drag";
import { STATUS_LABELS } from "../../utils/labels";
import { withViewTransition } from "../../utils/view-transition";
import { Button } from "../atoms/Button";
import { PencilIcon, TrashIcon } from "../atoms/icons";
import { PriorityBadge } from "../atoms/PriorityBadge";
import { StatusIcon } from "../atoms/StatusIcon";

export interface TaskCardActions {
  onMove: (id: number, status: TaskStatus) => void;
  onAssign: (id: number, assigneeId: number | null) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

type Props = TaskCardActions & {
  task: Task;
  users: User[];
  isPending: boolean;
};

export function TaskCard({
  task,
  users,
  isPending,
  onMove,
  onAssign,
  onEdit,
  onDelete,
}: Props) {
  const titleId = useId();
  const [isDragging, setIsDragging] = useState(false);

  return (
    // le drag & drop double la liste « Statut », qui reste le seul moyen au clavier
    <article
      aria-labelledby={titleId}
      aria-busy={isPending}
      draggable={!isPending}
      style={{ viewTransitionName: `task-${task.id}` }}
      onDragStart={(event) => {
        event.dataTransfer.setData(TASK_DRAG_TYPE, String(task.id));
        event.dataTransfer.effectAllowed = "move";
        setIsDragging(true);
      }}
      onDragEnd={() => setIsDragging(false)}
      className={`group rounded-xl border border-line bg-canvas p-3 shadow-card transition-[border-color,box-shadow,opacity] duration-200 ease-snap hover:border-line-strong hover:shadow-lift ${
        isPending
          ? "cursor-wait opacity-70"
          : "cursor-grab active:cursor-grabbing"
      } ${isDragging ? "opacity-40" : ""}`}
    >
      <div className="flex items-start gap-3">
        <h3
          id={titleId}
          className="min-w-0 flex-1 text-sm leading-5 font-medium text-pretty wrap-break-word"
        >
          {task.title}
        </h3>
        <PriorityBadge priority={task.priority} />
      </div>

      {task.description && (
        <p className="mt-1 line-clamp-2 text-[13px] leading-[1.45] wrap-break-word text-muted">
          {task.description}
        </p>
      )}

      <div className="mt-3 flex items-end gap-1.5">
        <div className="flex min-w-0 flex-1 flex-wrap gap-1.5">
          <SelectField
            id={`statut-${task.id}`}
            aria-label={`Statut de « ${task.title} »`}
            leading={<StatusIcon status={task.status} />}
            value={task.status}
            disabled={isPending}
            onChange={(event) => {
              const status = event.target.value as TaskStatus;
              withViewTransition(() => onMove(task.id, status));
            }}
          >
            {TASK_STATUSES.map((status) => (
              <option key={status} value={status}>
                {STATUS_LABELS[status]}
              </option>
            ))}
          </SelectField>

          <UserSelect
            aria-label={`Assigné de « ${task.title} »`}
            users={users}
            value={task.assigneeId}
            emptyLabel="Non assignée"
            disabled={isPending}
            onChange={(assigneeId) => onAssign(task.id, assigneeId)}
          />
        </div>

        <div className="reveal flex shrink-0">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Modifier"
            aria-describedby={titleId}
            title="Modifier"
            onClick={() => onEdit(task)}
          >
            <PencilIcon />
          </Button>
          <Button
            variant="ghost-danger"
            size="icon"
            aria-label="Supprimer"
            aria-describedby={titleId}
            title="Supprimer"
            onClick={() => onDelete(task)}
          >
            <TrashIcon />
          </Button>
        </div>
      </div>
    </article>
  );
}
