import { Router } from 'express';
import { authMiddleware } from '../../shared/middlewares/auth.middleware.js';
import { rateLimitMiddleware } from '../../shared/middlewares/rate-limit.middleware.js';
import { pushController } from './push.controller.js';

const router = Router();

router.put(
  '/me/push-tokens',
  rateLimitMiddleware.general,
  authMiddleware.user,
  pushController.saveToken,
);
router.delete(
  '/me/push-tokens',
  rateLimitMiddleware.general,
  authMiddleware.user,
  pushController.removeToken,
);

export const pushRoutes = router;
