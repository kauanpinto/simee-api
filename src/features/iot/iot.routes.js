import { Router } from 'express';
import { authMiddleware } from '../../shared/middlewares/auth.middleware.js';
import { rateLimitMiddleware } from '../../shared/middlewares/rate-limit.middleware.js';
import { iotController } from './iot.controller.js';

const router = Router();

router.get(
  '/iot/command',
  rateLimitMiddleware.device,
  authMiddleware.device,
  iotController.command,
);
router.post(
  '/iot/telemetry',
  rateLimitMiddleware.device,
  authMiddleware.device,
  iotController.telemetry,
);

export const iotRoutes = router;
