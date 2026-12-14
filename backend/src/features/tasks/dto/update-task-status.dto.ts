import { IsIn } from 'class-validator';
import { TASK_STATUSES } from '../types/task';
import type { TaskStatus } from '../types/task';

export class UpdateTaskStatusDto {
  @IsIn(TASK_STATUSES)
  status: TaskStatus;
}
