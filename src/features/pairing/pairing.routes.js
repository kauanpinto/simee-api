import { Router } from 'express';
import { authMiddleware } from '../../shared/middlewares/auth.middleware.js';
import { rateLimitMiddleware } from '../../shared/middlewares/rate-limit.middleware.js';
import { pairingController } from './pairing.controller.js';

const router = Router();

router.post(
  '/iot/pairing',
  rateLimitMiddleware.device,
  authMiddleware.device,
  pairingController.create,
);

export const pairingRoutes = router;
