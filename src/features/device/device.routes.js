import { Router } from 'express';
import { authMiddleware } from '../../shared/middlewares/auth.middleware.js';
import { deviceOwnerMiddleware } from '../../shared/middlewares/device-owner.middleware.js';
import { rateLimitMiddleware } from '../../shared/middlewares/rate-limit.middleware.js';
import { deviceController } from './device.controller.js';

const router = Router();

router.post(
  '/devices/pairing/preview',
  rateLimitMiddleware.claim,
  authMiddleware.user,
  deviceController.previewPairing,
);
router.post('/devices', rateLimitMiddleware.claim, authMiddleware.user, deviceController.claim);
router.get('/devices', rateLimitMiddleware.general, authMiddleware.user, deviceController.list);
router.get(
  '/devices/:id',
  rateLimitMiddleware.general,
  authMiddleware.user,
  deviceOwnerMiddleware.check,
  deviceController.getOne,
);
router.patch(
  '/devices/:id',
  rateLimitMiddleware.general,
  authMiddleware.user,
  deviceOwnerMiddleware.check,
  deviceController.patch,
);
router.put(
  '/devices/:id/relay',
  rateLimitMiddleware.general,
  authMiddleware.user,
  deviceOwnerMiddleware.check,
  deviceController.setRelay,
);
router.delete(
  '/devices/:id',
  rateLimitMiddleware.general,
  authMiddleware.user,
  deviceOwnerMiddleware.check,
  deviceController.remove,
);

export const deviceRoutes = router;
