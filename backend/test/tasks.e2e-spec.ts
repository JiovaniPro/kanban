import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from '../src/app.module';
import { TASKS_REPOSITORY } from '../src/features/tasks/repositories/tasks.repository';
import type { TasksRepository } from '../src/features/tasks/repositories/tasks.repository';
import type { Task } from '../src/features/tasks/types/task';
import { PrismaService } from '../src/global/prisma/prisma.service';
import { configureApp } from '../src/global/utils/configure-app';

describe('Tâches (e2e)', () => {
  let app: INestApplication<App>;
  let userId: number;

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleFixture.createNestApplication();
    configureApp(app);
    await app.init();
    ({ id: userId } = await app
      .get(PrismaService)
      .user.create({ data: { name: 'Testeur' } }));
  });

  afterAll(async () => {
    await app.close();
  });

  const http = () => request(app.getHttpServer());

  it('créer → modifier → changer de statut → supprimer', async () => {
    const created = await http()
      .post('/tasks')
      .send({ title: '  Préparer la démo  ' })
      .expect(201);
    const task = created.body as Task;
    expect(task).toMatchObject({
      title: 'Préparer la démo',
      status: 'TODO',
      priority: 'MEDIUM',
      assigneeId: null,
    });

    await http()
      .patch(`/tasks/${task.id}`)
      .send({ priority: 'HIGH', assigneeId: userId })
      .expect(200);
    await http()
      .patch(`/tasks/${task.id}/status`)
      .send({ status: 'IN_PROGRESS' })
      .expect(200);

    const found = await http()
      .get('/tasks')
      .query({ status: 'IN_PROGRESS', assigneeId: userId, search: 'démo' })
      .expect(200);
    expect(found.body).toEqual([
      { ...task, priority: 'HIGH', assigneeId: userId, status: 'IN_PROGRESS' },
    ]);
    await http().get('/tasks?status=DONE').expect(200, []);
    await http().get('/tasks?search=%25').expect(200, []);

    await http().delete(`/tasks/${task.id}`).expect(204);
    await http().get(`/tasks/${task.id}`).expect(404);
  });

  it('répond 400 ou 404 aux requêtes invalides', async () => {
    await http().post('/tasks').send({}).expect(400);
    await http().post('/tasks').send({ title: '   ' }).expect(400);
    await http().post('/tasks').send({ title: 'a', status: null }).expect(400);
    await http().post('/tasks').send({ title: 'a', extra: 1 }).expect(400);
    await http()
      .post('/tasks')
      .send({ title: 'a', assigneeId: 999 })
      .expect(400);
    await http().patch('/tasks/999').send({ title: null }).expect(400);
    await http().patch('/tasks/999').send({ title: 'a' }).expect(404);
    await http().patch('/tasks/999/status').send({}).expect(400);
    await http().delete('/tasks/999').expect(404);
    await http().get('/tasks/abc').expect(400);
    await http().get('/tasks?assigneeId=abc').expect(400);
  });

  it('répond 404 si la tâche disparaît pendant sa modification', async () => {
    // on simule une suppression pile entre la lecture et l'écriture
    const repository = app.get<TasksRepository>(TASKS_REPOSITORY);
    const ghost: Task = {
      id: 999,
      title: 'fantôme',
      description: null,
      status: 'TODO',
      priority: 'LOW',
      assigneeId: null,
    };
    const spy = jest.spyOn(repository, 'findById').mockResolvedValue(ghost);
    await http().patch('/tasks/999').send({ title: 'a' }).expect(404);
    await http()
      .patch('/tasks/999/status')
      .send({ status: 'DONE' })
      .expect(404);
    await http().delete('/tasks/999').expect(404);
    spy.mockRestore();
  });

  it('documente les routes existantes, et elles seules', async () => {
    const response = await http().get('/docs-json').expect(200);
    const { paths } = response.body as { paths: Record<string, object> };
    expect(Object.keys(paths).sort()).toEqual([
      '/tasks',
      '/tasks/{id}',
      '/tasks/{id}/status',
      '/users',
    ]);
  });

  it('liste les utilisateurs', async () => {
    await http()
      .get('/users')
      .expect(200, [{ id: userId, name: 'Testeur' }]);
  });
});
