import { Router } from 'express';
import { authMiddleware } from '../../shared/middlewares/auth.middleware.js';
import { rateLimitMiddleware } from '../../shared/middlewares/rate-limit.middleware.js';
import { dashboardController } from './dashboard.controller.js';

const router = Router();

router.get('/dashboard', rateLimitMiddleware.general, authMiddleware.user, dashboardController.get);

export const dashboardRoutes = router;
