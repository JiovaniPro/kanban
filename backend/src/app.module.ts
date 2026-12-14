import { Module } from '@nestjs/common';
import { TasksModule } from './features/tasks/tasks.module';
import { UsersModule } from './features/users/users.module';
import { PrismaModule } from './global/prisma/prisma.module';

@Module({
  imports: [PrismaModule, UsersModule, TasksModule],
})
export class AppModule {}
