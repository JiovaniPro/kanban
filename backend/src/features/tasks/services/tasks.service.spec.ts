// Faux positif connu sur les mocks Jest passés à expect().
/* eslint-disable @typescript-eslint/unbound-method */
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { UsersService } from '../../users/services/users.service';
import type { TasksRepository } from '../repositories/tasks.repository';
import type { Task } from '../types/task';
import { TasksService } from './tasks.service';

const task: Task = {
  id: 1,
  title: 'Écrire le README',
  description: null,
  status: 'TODO',
  priority: 'MEDIUM',
  assigneeId: null,
};

describe('TasksService', () => {
  let repository: jest.Mocked<TasksRepository>;
  let service: TasksService;

  beforeEach(() => {
    repository = {
      findAll: jest.fn(),
      findById: jest.fn((id) => Promise.resolve(id === task.id ? task : null)),
      create: jest.fn((data) => Promise.resolve({ ...task, ...data })),
      update: jest.fn((id, data) => Promise.resolve({ ...task, ...data, id })),
      delete: jest.fn(),
    };
    const users = new UsersService({
      findAll: () => Promise.resolve([]),
      findById: (id: number) =>
        Promise.resolve(id === 1 ? { id, name: 'Alice' } : null),
    });
    service = new TasksService(repository, users);
  });

  it('signale une tâche introuvable (404)', async () => {
    await expect(service.findOne(99)).rejects.toThrow(NotFoundException);
  });

  it('refuse un assigné inexistant (400) sans rien écrire', async () => {
    await expect(
      service.create({ title: 'Test', assigneeId: 42 }),
    ).rejects.toThrow(BadRequestException);
    expect(repository.create).not.toHaveBeenCalled();
  });

  it('ne modifie pas une tâche introuvable (404)', async () => {
    await expect(service.update(99, { status: 'DONE' })).rejects.toThrow(
      NotFoundException,
    );
    expect(repository.update).not.toHaveBeenCalled();
  });

  it('désassigne une tâche avec assigneeId null', async () => {
    await expect(
      service.update(1, { assigneeId: null }),
    ).resolves.toMatchObject({ assigneeId: null });
    expect(repository.update).toHaveBeenCalledWith(1, { assigneeId: null });
  });
});
