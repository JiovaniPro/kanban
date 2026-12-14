import { existsSync } from 'node:fs';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { configureApp } from './global/utils/configure-app';

async function bootstrap() {
  if (existsSync('.env')) process.loadEnvFile();
  const app = await NestFactory.create(AppModule);
  configureApp(app);
  await app.listen(process.env.PORT ?? 3001);
}
void bootstrap();
