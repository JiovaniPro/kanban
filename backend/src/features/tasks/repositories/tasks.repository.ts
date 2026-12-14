import type {
  CreateTaskData,
  Task,
  TaskFilters,
  UpdateTaskData,
} from '../types/task';

export const TASKS_REPOSITORY = Symbol('TASKS_REPOSITORY');

// ce dont le service a besoin pour stocker les tâches
export interface TasksRepository {
  findAll(filters: TaskFilters): Promise<Task[]>;
  findById(id: number): Promise<Task | null>;
  create(data: CreateTaskData): Promise<Task>;
  // null si la tâche n'existe pas
  update(id: number, data: UpdateTaskData): Promise<Task | null>;
  // false si la tâche n'existe pas
  delete(id: number): Promise<boolean>;
}
