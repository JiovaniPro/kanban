import { INestApplication, ValidationPipe } from '@nestjs/common';
import { setupSwagger } from './setup-swagger';

// les tests e2e l'utilisent aussi, comme ça ils testent la vraie config
export function configureApp(app: INestApplication) {
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.enableCors({ origin: 'http://localhost:3000' });
  setupSwagger(app);
}
