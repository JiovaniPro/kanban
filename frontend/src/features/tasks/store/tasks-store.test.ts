import { beforeEach, describe, expect, it, vi } from "vitest";
import * as api from "../services/tasks-api";
import type { Task } from "../types/task";
import { filterTasks, groupByStatus } from "./selectors";
import { useTasksStore } from "./tasks-store";

vi.mock("../services/tasks-api");

const task: Task = {
  id: 1,
  title: "Écrire le README",
  description: null,
  status: "TODO",
  priority: "MEDIUM",
  assigneeId: null,
};
const other: Task = {
  ...task,
  id: 2,
  title: "Démo",
  status: "DONE",
  assigneeId: 7,
};

const store = () => useTasksStore.getState();
const initialState = useTasksStore.getState();

beforeEach(() => {
  vi.resetAllMocks();
  useTasksStore.setState({ ...initialState, tasks: [task, other] }, true);
});

describe("fetchTasks", () => {
  it("charge les tâches", async () => {
    vi.mocked(api.fetchTasks).mockResolvedValue([other]);
    await store().fetchTasks();
    expect(store()).toMatchObject({
      tasks: [other],
      isLoading: false,
      loadError: null,
    });
  });

  it("expose le message d'erreur", async () => {
    vi.mocked(api.fetchTasks).mockRejectedValue(new Error("API injoignable"));
    await store().fetchTasks();
    expect(store()).toMatchObject({
      isLoading: false,
      loadError: "API injoignable",
    });
  });
});

describe("moveTask", () => {
  it("déplace la tâche avant la réponse de l'API", async () => {
    vi.mocked(api.updateTaskStatus).mockReturnValue(new Promise(() => {}));
    void store().moveTask(1, "DONE");
    expect(store().tasks[0].status).toBe("DONE");
    expect(store().pendingIds).toEqual([1]);
  });

  it("annule le déplacement si l'API échoue", async () => {
    vi.mocked(api.updateTaskStatus).mockRejectedValue(new Error("Panne"));
    await store().moveTask(1, "DONE");
    expect(store().tasks).toEqual([task, other]);
    expect(store()).toMatchObject({ actionError: "Panne", pendingIds: [] });
  });

  it("ignore un second changement tant que le premier est en cours", async () => {
    vi.mocked(api.updateTaskStatus).mockReturnValue(new Promise(() => {}));
    void store().moveTask(1, "IN_PROGRESS");
    void store().moveTask(1, "DONE");
    expect(api.updateTaskStatus).toHaveBeenCalledTimes(1);
  });
});

describe("autres actions", () => {
  it("assignTask revient à l'ancien assigné si l'API échoue", async () => {
    vi.mocked(api.updateTask).mockRejectedValue(new Error("Panne"));
    await store().assignTask(2, null);
    expect(store().tasks[1].assigneeId).toBe(7);
  });

  it("addTask ajoute la tâche renvoyée par l'API", async () => {
    vi.mocked(api.createTask).mockResolvedValue({ ...task, id: 3 });
    await store().addTask(task);
    expect(store().tasks.map(({ id }) => id)).toEqual([1, 2, 3]);
  });

  it("updateTask remplace la tâche", async () => {
    vi.mocked(api.updateTask).mockResolvedValue({ ...task, title: "Nouveau" });
    await store().updateTask(1, { title: "Nouveau" });
    expect(store().tasks[0].title).toBe("Nouveau");
  });

  it("deleteTask garde la tâche si l'API refuse", async () => {
    vi.mocked(api.deleteTask).mockRejectedValue(new Error("Panne"));
    await expect(store().deleteTask(1)).rejects.toThrow("Panne");
    expect(store().tasks).toHaveLength(2);
  });
});

describe("sélecteurs", () => {
  const all = { status: null, assigneeId: null, search: "" };

  it("filtre par statut, assigné et titre", () => {
    const tasks = [task, other];
    expect(filterTasks(tasks, { ...all, status: "DONE" })).toEqual([other]);
    expect(filterTasks(tasks, { ...all, assigneeId: 7 })).toEqual([other]);
    expect(filterTasks(tasks, { ...all, search: " écrire " })).toEqual([task]);
  });

  it("répartit les tâches dans les trois colonnes", () => {
    expect(groupByStatus([task, other])).toEqual({
      TODO: [task],
      IN_PROGRESS: [],
      DONE: [other],
    });
  });
});
