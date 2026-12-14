import { INestApplication, ValidationPipe } from '@nestjs/common';
import { setupSwagger } from './setup-swagger';

// branche la validation des entrées, le CORS et la doc Swagger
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
