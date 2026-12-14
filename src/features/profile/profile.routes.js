import { Router } from 'express';
import { authMiddleware } from '../../shared/middlewares/auth.middleware.js';
import { rateLimitMiddleware } from '../../shared/middlewares/rate-limit.middleware.js';
import { profileController } from './profile.controller.js';

const router = Router();

router.get('/profile', rateLimitMiddleware.general, authMiddleware.user, profileController.get);
router.put('/profile', rateLimitMiddleware.general, authMiddleware.user, profileController.update);

export const profileRoutes = router;
