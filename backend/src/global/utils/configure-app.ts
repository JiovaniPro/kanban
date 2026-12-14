import { INestApplication, ValidationPipe } from '@nestjs/common';

// Partagé entre main.ts et les tests e2e : ils exercent la même configuration.
export function configureApp(app: INestApplication) {
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.enableCors({ origin: 'http://localhost:3000' });
}
