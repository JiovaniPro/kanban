import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { UsersService } from '../../users/services/users.service';
import { TASKS_REPOSITORY } from '../repositories/tasks.repository';
import type { TasksRepository } from '../repositories/tasks.repository';
import type {
  CreateTaskData,
  TaskFilters,
  UpdateTaskData,
} from '../types/task';

@Injectable()
export class TasksService {
  constructor(
    @Inject(TASKS_REPOSITORY) private readonly repository: TasksRepository,
    private readonly users: UsersService,
  ) {}

  findAll(filters: TaskFilters) {
    return this.repository.findAll(filters);
  }

  async findOne(id: number) {
    const task = await this.repository.findById(id);
    if (!task) throw this.notFound(id);
    return task;
  }

  async create(data: CreateTaskData) {
    await this.assertAssigneeExists(data.assigneeId);
    return this.repository.create(data);
  }

  async update(id: number, data: UpdateTaskData) {
    await this.findOne(id);
    await this.assertAssigneeExists(data.assigneeId);
    // elle a pu être supprimée entre la lecture et l'écriture
    const task = await this.repository.update(id, data);
    if (!task) throw this.notFound(id);
    return task;
  }

  async remove(id: number) {
    if (!(await this.repository.delete(id))) throw this.notFound(id);
  }

  private notFound(id: number) {
    return new NotFoundException(`Tâche ${id} introuvable`);
  }

  private async assertAssigneeExists(assigneeId?: number | null) {
    if (assigneeId == null) return;
    if (!(await this.users.exists(assigneeId))) {
      throw new BadRequestException(`Utilisateur ${assigneeId} inexistant`);
    }
  }
}
