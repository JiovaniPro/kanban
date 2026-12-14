import { Transform } from 'class-transformer';
import {
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Min,
  ValidateIf,
} from 'class-validator';
import { TASK_PRIORITIES, TASK_STATUSES } from '../types/task';
import type { TaskPriority, TaskStatus } from '../types/task';

export class CreateTaskDto {
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @IsNotEmpty()
  title: string;

  // null = on efface la description
  @IsOptional()
  @IsString()
  description?: string | null;

  // pas de IsOptional ici, sinon null passerait (la colonne est obligatoire)
  @ValidateIf((_, value) => value !== undefined)
  @IsIn(TASK_STATUSES)
  status?: TaskStatus;

  @ValidateIf((_, value) => value !== undefined)
  @IsIn(TASK_PRIORITIES)
  priority?: TaskPriority;

  // null = plus personne sur la tâche
  @IsOptional()
  @IsInt()
  @Min(1)
  assigneeId?: number | null;
}
