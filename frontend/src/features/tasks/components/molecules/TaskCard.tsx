import { SelectField } from "@/global/components/atoms/SelectField";
import { Avatar } from "@/features/users/components/atoms/Avatar";
import { UserSelect } from "@/features/users/components/molecules/UserSelect";
import type { User } from "@/features/users/types/user";
import { TASK_STATUSES } from "../../types/task";
import type { Task, TaskStatus } from "../../types/task";
import { STATUS_LABELS } from "../../utils/labels";
import { Button } from "../atoms/Button";
import { PriorityBadge } from "../atoms/PriorityBadge";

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
  const assignee = users.find((user) => user.id === task.assigneeId);

  return (
    <article className="space-y-3 rounded-lg border border-zinc-200 bg-white p-3 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <h3 className="min-w-0 font-medium wrap-break-word">{task.title}</h3>
        <PriorityBadge priority={task.priority} />
      </div>

      {task.description && (
        <p className="line-clamp-3 text-sm wrap-break-word text-zinc-600">
          {task.description}
        </p>
      )}

      <div className="flex items-center gap-2">
        <Avatar name={assignee?.name} />
        <UserSelect
          aria-label={`Assigné de « ${task.title} »`}
          users={users}
          value={task.assigneeId}
          emptyLabel="Non assignée"
          disabled={isPending}
          onChange={(assigneeId) => onAssign(task.id, assigneeId)}
        />
      </div>

      <SelectField
        aria-label={`Statut de « ${task.title} »`}
        value={task.status}
        disabled={isPending}
        onChange={(event) => onMove(task.id, event.target.value as TaskStatus)}
      >
        {TASK_STATUSES.map((status) => (
          <option key={status} value={status}>
            {STATUS_LABELS[status]}
          </option>
        ))}
      </SelectField>

      <div className="flex justify-end gap-2">
        <Button onClick={() => onEdit(task)}>Modifier</Button>
        <Button onClick={() => onDelete(task)}>Supprimer</Button>
      </div>
    </article>
  );
}
