import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module';
import { TasksController } from './controllers/tasks.controller';
import { PrismaTasksRepository } from './repositories/prisma-tasks.repository';
import { TASKS_REPOSITORY } from './repositories/tasks.repository';
import { TasksService } from './services/tasks.service';

@Module({
  imports: [UsersModule],
  controllers: [TasksController],
  providers: [
    TasksService,
    { provide: TASKS_REPOSITORY, useClass: PrismaTasksRepository },
  ],
})
export class TasksModule {}
