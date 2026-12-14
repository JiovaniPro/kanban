import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../global/prisma/prisma.service';
import type {
  CreateTaskData,
  TaskFilters,
  UpdateTaskData,
} from '../types/task';
import type { TasksRepository } from './tasks.repository';

@Injectable()
export class PrismaTasksRepository implements TasksRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll({ status, assigneeId, search }: TaskFilters) {
    // Prisma ignore les critères undefined.
    const tasks = await this.prisma.task.findMany({
      where: { status, assigneeId, title: { contains: search } },
      orderBy: { id: 'asc' },
    });
    // contains laisse passer % et _ comme jokers LIKE : on revérifie à la lettre.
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
    return this.prisma.task.update({ where: { id }, data });
  }

  async delete(id: number) {
    await this.prisma.task.delete({ where: { id } });
  }
}
