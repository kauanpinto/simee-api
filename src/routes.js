import { Router } from 'express';
import { dashboardRoutes } from './features/dashboard/dashboard.routes.js';
import { deviceRoutes } from './features/device/device.routes.js';
import { healthRoutes } from './features/health/health.routes.js';
import { iotRoutes } from './features/iot/iot.routes.js';
import { pairingRoutes } from './features/pairing/pairing.routes.js';
import { profileRoutes } from './features/profile/profile.routes.js';
import { pushRoutes } from './features/push/push.routes.js';

const v1 = Router();

v1.use(pairingRoutes);
v1.use(deviceRoutes);
v1.use(iotRoutes);
v1.use(dashboardRoutes);
v1.use(pushRoutes);
v1.use(profileRoutes);

const appRoutes = Router();

appRoutes.use(healthRoutes);
appRoutes.use('/v1', v1);

export { appRoutes };
