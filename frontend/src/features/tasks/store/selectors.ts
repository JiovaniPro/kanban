import { TASK_STATUSES } from "../types/task";
import type { Task, TaskFilters, TaskStatus } from "../types/task";

export function filterTasks(
  tasks: Task[],
  { status, assigneeId, search }: TaskFilters,
) {
  const needle = search.trim().toLowerCase();
  return tasks.filter(
    (task) =>
      (status === null || task.status === status) &&
      (assigneeId === null || task.assigneeId === assigneeId) &&
      task.title.toLowerCase().includes(needle),
  );
}

export function groupByStatus(tasks: Task[]) {
  return Object.fromEntries(
    TASK_STATUSES.map((status) => [
      status,
      tasks.filter((task) => task.status === status),
    ]),
  ) as Record<TaskStatus, Task[]>;
}
