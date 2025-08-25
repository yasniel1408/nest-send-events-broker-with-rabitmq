import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Configurar validaciones globales
  app.useGlobalPipes(new ValidationPipe({
    transform: true,
    whitelist: true,
    forbidNonWhitelisted: true
  }));
  
  // Configurar Swagger
  const config = new DocumentBuilder()
    .setTitle('Users Service API')
    .setDescription('Microservicio de usuarios con arquitectura hexagonal. Gestiona usuarios y publica eventos para sincronización con otros servicios.')
    .setVersion('1.0')
    .addTag('Users', 'Operaciones relacionadas con usuarios')
    .build();
  
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document, {
    customSiteTitle: 'Users Service - API Documentation',
    customCss: '.swagger-ui .topbar { display: none }'
  });
  
  // Configurar puerto
  const port = process.env.PORT || 3001;
  
  await app.listen(port);
  console.log(`Users service running on port ${port}`);
  console.log(`Swagger documentation available at: http://localhost:${port}/api/docs`);
}

bootstrap().catch(error => {
  console.error('Error starting application:', error);
  process.exit(1);
}); 