// à garder synchro avec le back (backend/src/features/tasks/types/task.ts)
export const TASK_STATUSES = ["TODO", "IN_PROGRESS", "DONE"] as const;
export const TASK_PRIORITIES = ["LOW", "MEDIUM", "HIGH"] as const;

export type TaskStatus = (typeof TASK_STATUSES)[number];
export type TaskPriority = (typeof TASK_PRIORITIES)[number];

export interface Task {
  id: number;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  assigneeId: number | null;
}

export type TaskInput = Omit<Task, "id">;

export interface TaskFilters {
  status: TaskStatus | null;
  assigneeId: number | null;
  search: string;
}
