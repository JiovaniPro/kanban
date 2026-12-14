import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

// la doc sur /docs, le JSON brut sur /docs-json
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
