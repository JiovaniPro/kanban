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
    if (!task) throw new NotFoundException(`Tâche ${id} introuvable`);
    return task;
  }

  async create(data: CreateTaskData) {
    await this.assertAssigneeExists(data.assigneeId);
    return this.repository.create(data);
  }

  async update(id: number, data: UpdateTaskData) {
    await this.findOne(id);
    await this.assertAssigneeExists(data.assigneeId);
    return this.repository.update(id, data);
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.repository.delete(id);
  }

  private async assertAssigneeExists(assigneeId?: number | null) {
    if (assigneeId == null) return;
    if (!(await this.users.exists(assigneeId))) {
      throw new BadRequestException(`Utilisateur ${assigneeId} inexistant`);
    }
  }
}
