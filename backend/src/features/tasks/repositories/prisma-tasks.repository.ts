import { Injectable } from '@nestjs/common';
import { Prisma } from '../../../generated/prisma/client';
import { PrismaService } from '../../../global/prisma/prisma.service';
import type {
  CreateTaskData,
  TaskFilters,
  UpdateTaskData,
} from '../types/task';
import type { TasksRepository } from './tasks.repository';

// renvoie null si la tâche n'existe pas, relance les autres erreurs
function ignoreMissing(error: unknown): null {
  if (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === 'P2025'
  ) {
    return null;
  }
  throw error;
}

// lecture et écriture des tâches en base, avec Prisma
@Injectable()
export class PrismaTasksRepository implements TasksRepository {
  constructor(private readonly prisma: PrismaService) {}

  // liste les tâches selon le statut, l'assigné et un mot du titre
  async findAll({ status, assigneeId, search }: TaskFilters) {
    const tasks = await this.prisma.task.findMany({
      where: { status, assigneeId, title: { contains: search } },
      orderBy: { id: 'asc' },
    });
    const needle = search?.toLowerCase();
    return needle
      ? tasks.filter((task) => task.title.toLowerCase().includes(needle))
      : tasks;
  }

  findById(id: number) {
    return this.prisma.task.findUnique({ where: { id } });
  }

  create(data: CreateTaskData) {
    return this.prisma.task.create({ data });
  }

  update(id: number, data: UpdateTaskData) {
    return this.prisma.task
      .update({ where: { id }, data })
      .catch(ignoreMissing);
  }

  async delete(id: number) {
    const deleted = await this.prisma.task
      .delete({ where: { id } })
      .catch(ignoreMissing);
    return deleted !== null;
  }
}
