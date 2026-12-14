import { useEffect, useMemo } from "react";
import { filterTasks, groupByStatus } from "../store/selectors";
import { useTasksStore } from "../store/tasks-store";
import { TASK_STATUSES } from "../types/task";
import type { Task, TaskStatus } from "../types/task";

const lengths = (groups: Record<TaskStatus, Task[]>) =>
  Object.fromEntries(
    TASK_STATUSES.map((status) => [status, groups[status].length]),
  ) as Record<TaskStatus, number>;

// charge les tâches et prépare tout ce que le tableau affiche
export function useTaskBoard() {
  const tasks = useTasksStore((state) => state.tasks);
  const filters = useTasksStore((state) => state.filters);
  const fetchTasks = useTasksStore((state) => state.fetchTasks);

  useEffect(() => {
    void fetchTasks();
  }, [fetchTasks]);

  // le statut choisit les colonnes affichées, il ne filtre pas les cartes
  const columns = useMemo(
    () => groupByStatus(filterTasks(tasks, { ...filters, status: null })),
    [tasks, filters],
  );
  const totals = useMemo(() => lengths(groupByStatus(tasks)), [tasks]);

  return {
    columns,
    counts: lengths(columns),
    totals,
    total: tasks.length,
    filters,
  };
}
