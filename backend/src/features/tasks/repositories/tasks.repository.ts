import type {
  CreateTaskData,
  Task,
  TaskFilters,
  UpdateTaskData,
} from '../types/task';

export const TASKS_REPOSITORY = Symbol('TASKS_REPOSITORY');

export interface TasksRepository {
  findAll(filters: TaskFilters): Promise<Task[]>;
  findById(id: number): Promise<Task | null>;
  create(data: CreateTaskData): Promise<Task>;
  // null si la tâche a disparu entre-temps
  update(id: number, data: UpdateTaskData): Promise<Task | null>;
  // false si elle était déjà supprimée
  delete(id: number): Promise<boolean>;
}
