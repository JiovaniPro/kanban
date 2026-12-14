import { apiFetch } from "@/global/services/api-client";
import type { Task, TaskInput, TaskStatus } from "../types/task";

// appels à l'API des tâches
export const fetchTasks = () => apiFetch<Task[]>("/tasks");

export const createTask = (input: TaskInput) =>
  apiFetch<Task>("/tasks", "POST", input);

export const updateTask = (id: number, input: Partial<TaskInput>) =>
  apiFetch<Task>(`/tasks/${id}`, "PATCH", input);

export const updateTaskStatus = (id: number, status: TaskStatus) =>
  apiFetch<Task>(`/tasks/${id}/status`, "PATCH", { status });

export const deleteTask = (id: number) =>
  apiFetch<void>(`/tasks/${id}`, "DELETE");
