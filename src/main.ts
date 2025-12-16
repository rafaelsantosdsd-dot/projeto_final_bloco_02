import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  process.env.TZ = '-03:00'

  app.useGlobalPipes(new ValidationPipe);

  app.enableCors({
    origin: 'https://farmacia.com', 
    methods: 'findAll,findByID,GET,POST,PUT,DELETE', 
    allowedHeaders: 'Content-Type, Authorization', })

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
