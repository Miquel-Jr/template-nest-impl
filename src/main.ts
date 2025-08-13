// src/main.ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

export async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api/v1');
  // --- Swagger ---
  const config = new DocumentBuilder()
    .setTitle('Cursos API')
    .setDescription('API REST de ejemplo (coexiste con GraphQL)')
    .setVersion('1.0.0')
    .addBearerAuth() // si luego usas JWT
    .build();

  const document = SwaggerModule.createDocument(app, config, {
    // por si quieres incluir solo ciertos módulos/controladores en el futuro
  });
  SwaggerModule.setup('docs', app, document, {
    swaggerOptions: { persistAuthorization: true },
  });
  // --- fin Swagger ---

  await app.listen(3000);
  console.log('Swagger: http://localhost:3000/docs');
  console.log('GraphQL: http://localhost:3000/graphql');
}
bootstrap();
