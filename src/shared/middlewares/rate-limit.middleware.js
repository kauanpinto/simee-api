import { ipKeyGenerator, rateLimit } from 'express-rate-limit';

const options = {
  windowMs: 15 * 60_000,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
};

function deviceKey(req) {
  const header = req.headers.authorization ?? '';

  if (header.startsWith('Device ')) {
    return `device:${header.slice(7).split('.')[0]}`;
  }

  return ipKeyGenerator(req.ip);
}

export const rateLimitMiddleware = {
  general: rateLimit({ ...options, limit: 300 }),
  claim: rateLimit({ ...options, limit: 20 }),
  device: rateLimit({ ...options, limit: 1000, keyGenerator: deviceKey }),
};
