import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { ExpressAdapter } from '@nestjs/platform-express';
import { AppModule } from './app.module';
import * as express from 'express';
import * as helmet from 'helmet';
import * as serverless from 'serverless-http';

let cachedServer: any;

async function createApp() {
  const server = express();
  const app = await NestFactory.create(AppModule, new ExpressAdapter(server), { logger: ['error', 'warn', 'log'] });
  app.use(helmet());
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  await app.init();
  return app;
}

export const handler = async (event: any, context: any) => {
  if (!cachedServer) {
    const app = await createApp();
    cachedServer = serverless(app.getHttpAdapter().getInstance());
  }

  return cachedServer(event, context);
};

if (process.env.NODE_ENV !== 'production') {
  createApp().then((app) => app.listen(3333));
}
