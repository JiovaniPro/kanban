import { useId } from "react";
import type { User } from "@/features/users/types/user";
import type { Task, TaskStatus } from "../../types/task";
import { STATUS_LABELS } from "../../utils/labels";
import { TaskCard } from "../molecules/TaskCard";
import type { TaskCardActions } from "../molecules/TaskCard";

type Props = TaskCardActions & {
  status: TaskStatus;
  tasks: Task[];
  users: User[];
  pendingIds: number[];
};

export function TaskColumn({
  status,
  tasks,
  users,
  pendingIds,
  ...actions
}: Props) {
  const titleId = useId();

  return (
    <section
      aria-labelledby={titleId}
      className="min-w-0 rounded-xl bg-zinc-100 p-3"
    >
      <div className="mb-3 flex items-center justify-between">
        <h2 id={titleId} className="font-semibold">
          {STATUS_LABELS[status]}
        </h2>
        <span className="rounded-full bg-white px-2 py-0.5 text-sm text-zinc-600">
          {tasks.length}
        </span>
      </div>

      {tasks.length === 0 ? (
        <p className="py-6 text-center text-sm text-zinc-500">Aucune tâche</p>
      ) : (
        <ul className="space-y-3">
          {tasks.map((task) => (
            <li key={task.id}>
              <TaskCard
                task={task}
                users={users}
                isPending={pendingIds.includes(task.id)}
                {...actions}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
