import { useId, useState } from "react";
import type { DragEvent } from "react";
import type { User } from "@/features/users/types/user";
import type { Task, TaskStatus } from "../../types/task";
import { TASK_DRAG_TYPE } from "../../utils/drag";
import { STATUS_LABELS } from "../../utils/labels";
import { withViewTransition } from "../../utils/view-transition";
import { Button } from "../atoms/Button";
import { PlusIcon } from "../atoms/icons";
import { StatusIcon } from "../atoms/StatusIcon";
import { TaskCard } from "../molecules/TaskCard";
import type { TaskCardActions } from "../molecules/TaskCard";

type Props = TaskCardActions & {
  status: TaskStatus;
  tasks: Task[];
  users: User[];
  pendingIds: number[];
  onCreate: (status: TaskStatus) => void;
};

export function TaskColumn({
  status,
  tasks,
  users,
  pendingIds,
  onCreate,
  ...actions
}: Props) {
  const titleId = useId();
  const [isOver, setIsOver] = useState(false);
  const addLabel = `Ajouter une tâche dans « ${STATUS_LABELS[status]} »`;

  const dragOver = (event: DragEvent) => {
    if (!event.dataTransfer.types.includes(TASK_DRAG_TYPE)) return;
    // sans preventDefault, le navigateur refuse le dépôt
    event.preventDefault();
    setIsOver(true);
  };

  const drop = (event: DragEvent) => {
    event.preventDefault();
    setIsOver(false);
    const id = Number(event.dataTransfer.getData(TASK_DRAG_TYPE));
    if (id && !tasks.some((task) => task.id === id)) {
      withViewTransition(() => actions.onMove(id, status));
    }
  };

  return (
    <section
      aria-labelledby={titleId}
      onDragOver={dragOver}
      onDragLeave={(event) => {
        // survoler une carte de la colonne déclenche aussi dragleave
        if (!event.currentTarget.contains(event.relatedTarget as Node))
          setIsOver(false);
      }}
      onDrop={drop}
      className={`flex min-w-0 flex-col gap-2 rounded-[18px] p-2 transition-colors duration-200 ${
        isOver
          ? "bg-lime-soft ring-1 ring-lime-ink/30 ring-inset"
          : "bg-surface"
      }`}
    >
      <div className="flex h-8 items-center gap-2 pl-2">
        <StatusIcon status={status} />
        <h2 id={titleId} className="text-[13px] font-semibold">
          {STATUS_LABELS[status]}
        </h2>
        <span className="rounded-full bg-canvas px-1.5 text-xs leading-5 font-medium text-muted tabular-nums shadow-card">
          {tasks.length}
        </span>
        <Button
          variant="ghost"
          size="icon"
          className="ml-auto"
          aria-label={addLabel}
          title={addLabel}
          onClick={() => onCreate(status)}
        >
          <PlusIcon />
        </Button>
      </div>

      {tasks.length > 0 && (
        <ul className="flex flex-col gap-2">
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

      {isOver ? (
        // la place où la carte va atterrir
        <div
          aria-hidden
          className="h-16 rounded-xl border-2 border-dashed border-lime-ink/40 bg-lime/30"
        />
      ) : (
        tasks.length === 0 && (
          <div className="flex flex-col items-center gap-0.5 rounded-xl border border-dashed border-line-strong px-4 py-8 text-center">
            <p className="text-[13px] font-medium text-muted">Aucune tâche</p>
            <p className="hidden text-xs text-muted pointer-fine:block">
              Glissez une carte ici
            </p>
          </div>
        )
      )}
    </section>
  );
}
