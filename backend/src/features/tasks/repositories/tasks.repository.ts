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
  update(id: number, data: UpdateTaskData): Promise<Task>;
  delete(id: number): Promise<void>;
}
