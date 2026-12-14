import { create } from "zustand";
import * as api from "../services/tasks-api";
import type { Task, TaskFilters, TaskInput, TaskStatus } from "../types/task";

interface TasksState {
  tasks: Task[];
  filters: TaskFilters;
  isLoading: boolean;
  loadError: string | null;
  // erreur d'une modif optimiste (déjà annulée)
  actionError: string | null;
  // tâches qui attendent encore la réponse de l'API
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

export const EMPTY_FILTERS: TaskFilters = {
  status: null,
  assigneeId: null,
  search: "",
};

export const useTasksStore = create<TasksState>()((set, get) => {
  const patchTask = (id: number, patch: Partial<Task>) =>
    set(({ tasks }) => ({
      tasks: tasks.map((task) =>
        task.id === id ? { ...task, ...patch } : task,
      ),
    }));

  // on applique tout de suite, et on revient en arrière si l'API refuse
  const patchOptimistically = async (
    id: number,
    patch: Partial<Task>,
    request: () => Promise<unknown>,
  ) => {
    const previous = get().tasks.find((task) => task.id === id);
    // une seule modif à la fois par tâche, sinon le rollback devient faux
    if (!previous || get().pendingIds.includes(id)) return;

    set(({ pendingIds }) => ({
      pendingIds: [...pendingIds, id],
      actionError: null,
    }));
    patchTask(id, patch);
    try {
      await request();
    } catch (error) {
      // on ne remet que les champs touchés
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
    filters: EMPTY_FILTERS,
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

    // ici les erreurs remontent à la modale qui a lancé l'action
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
