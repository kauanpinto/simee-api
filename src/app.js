import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { env } from './config/env.js';
import { appRoutes } from './routes.js';
import { errorHandler } from './shared/middlewares/error-handler.middleware.js';
import { httpError } from './shared/utils/http-error.util.js';

export function createApp() {
  const app = express();

  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(helmet());
  app.use(
    cors({
      origin: env.CORS_ORIGIN,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
      allowedHeaders: ['Content-Type', 'Authorization', 'ngrok-skip-browser-warning'],
    }),
  );
  app.use(express.json({ limit: '10kb' }));
  app.use(appRoutes);
  app.use((_req, _res, next) => next(httpError(404, 'not_found')));
  app.use(errorHandler);

  return app;
}
