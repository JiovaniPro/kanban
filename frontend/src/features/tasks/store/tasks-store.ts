import { create } from "zustand";
import * as api from "../services/tasks-api";
import type { Task, TaskFilters, TaskInput, TaskStatus } from "../types/task";

interface TasksState {
  tasks: Task[];
  filters: TaskFilters;
  isLoading: boolean;
  loadError: string | null;
  /** Échec d'un changement optimiste, déjà annulé. */
  actionError: string | null;
  /** Tâches dont un changement optimiste attend la réponse de l'API. */
  pendingIds: number[];
  fetchTasks: () => Promise<void>;
  addTask: (input: TaskInput) => Promise<void>;
  updateTask: (id: number, input: Partial<TaskInput>) => Promise<void>;
  moveTask: (id: number, status: TaskStatus) => Promise<void>;
  assignTask: (id: number, assigneeId: number | null) => Promise<void>;
  deleteTask: (id: number) => Promise<void>;
  setFilters: (filters: Partial<TaskFilters>) => void;
  dismissError: () => void;
}

export const useTasksStore = create<TasksState>()((set, get) => {
  const patchTask = (id: number, patch: Partial<Task>) =>
    set(({ tasks }) => ({
      tasks: tasks.map((task) =>
        task.id === id ? { ...task, ...patch } : task,
      ),
    }));

  /** Applique `patch` tout de suite, puis l'annule si la requête échoue. */
  const patchOptimistically = async (
    id: number,
    patch: Partial<Task>,
    request: () => Promise<unknown>,
  ) => {
    const previous = get().tasks.find((task) => task.id === id);
    // Un seul changement à la fois par tâche : le rollback reste fiable.
    if (!previous || get().pendingIds.includes(id)) return;

    set(({ pendingIds }) => ({
      pendingIds: [...pendingIds, id],
      actionError: null,
    }));
    patchTask(id, patch);
    try {
      await request();
    } catch (error) {
      // On ne restaure que les champs modifiés.
      patchTask(
        id,
        Object.fromEntries(
          Object.keys(patch).map((key) => [key, previous[key as keyof Task]]),
        ),
      );
      set({ actionError: (error as Error).message });
    } finally {
      set(({ pendingIds }) => ({
        pendingIds: pendingIds.filter((pending) => pending !== id),
      }));
    }
  };

  return {
    tasks: [],
    filters: { status: null, assigneeId: null, search: "" },
    isLoading: true,
    loadError: null,
    actionError: null,
    pendingIds: [],

    fetchTasks: async () => {
      set({ isLoading: true, loadError: null });
      try {
        set({ tasks: await api.fetchTasks(), isLoading: false });
      } catch (error) {
        set({ loadError: (error as Error).message, isLoading: false });
      }
    },

    // Les erreurs de ces trois actions remontent à la fenêtre qui les a lancées.
    addTask: async (input) => {
      const created = await api.createTask(input);
      set(({ tasks }) => ({ tasks: [...tasks, created] }));
    },
    updateTask: async (id, input) => {
      patchTask(id, await api.updateTask(id, input));
    },
    deleteTask: async (id) => {
      await api.deleteTask(id);
      set(({ tasks }) => ({ tasks: tasks.filter((task) => task.id !== id) }));
    },

    moveTask: (id, status) =>
      patchOptimistically(id, { status }, () =>
        api.updateTaskStatus(id, status),
      ),
    assignTask: (id, assigneeId) =>
      patchOptimistically(id, { assigneeId }, () =>
        api.updateTask(id, { assigneeId }),
      ),

    setFilters: (filters) =>
      set((state) => ({ filters: { ...state.filters, ...filters } })),
    dismissError: () => set({ actionError: null }),
  };
});
