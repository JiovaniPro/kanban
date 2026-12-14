import { useEffect, useMemo } from "react";
import { filterTasks, groupByStatus } from "../store/selectors";
import { useTasksStore } from "../store/tasks-store";

/** Charge les tâches et dérive les colonnes affichées. */
export function useTaskBoard() {
  const tasks = useTasksStore((state) => state.tasks);
  const filters = useTasksStore((state) => state.filters);
  const fetchTasks = useTasksStore((state) => state.fetchTasks);

  useEffect(() => {
    void fetchTasks();
  }, [fetchTasks]);

  const columns = useMemo(
    () => groupByStatus(filterTasks(tasks, filters)),
    [tasks, filters],
  );

  return { columns, filters, total: tasks.length };
}
