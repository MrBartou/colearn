import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ResponseExceptionFilter } from './common/response.filter';
import { ResponseWrapperInterceptor } from './common/response.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: 'http://localhost:3000',
    credentials: true,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );
  app.useGlobalFilters(new ResponseExceptionFilter());
  app.useGlobalInterceptors(new ResponseWrapperInterceptor());

  await app.listen(3001);
}
bootstrap();
