import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

// publie la doc de l'API sur /docs
export function setupSwagger(app: INestApplication) {
  const config = new DocumentBuilder()
    .setTitle('Mini Kanban')
    .setDescription('API de gestion des tâches')
    .setVersion('1.0')
    .build();

  SwaggerModule.setup('docs', app, () =>
    SwaggerModule.createDocument(app, config),
  );
}
