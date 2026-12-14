import { healthService } from './health.service.js';

async function get(_req, res) {
  const database = await healthService.checkDatabase();

  return res.status(database ? 200 : 503).json({
    status: database ? 'ok' : 'degraded',
    database: database ? 'up' : 'down',
  });
}

export const healthController = { get };
