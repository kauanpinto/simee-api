import { DEVICE_ID_PATTERN } from '../../config/rules.js';
import { deviceRepository } from '../../features/device/device.repository.js';
import { auth } from '../../libs/firebase.js';
import { safeEqual, sha256 } from '../utils/crypto.util.js';
import { httpError } from '../utils/http-error.util.js';

function bearerToken(header) {
  if (!header?.startsWith('Bearer ')) return null;

  return header.slice(7).trim() || null;
}

function parseDeviceCredential(header) {
  if (!header?.startsWith('Device ')) return null;

  const value = header.slice(7).trim();
  const dot = value.indexOf('.');

  if (dot <= 0 || dot === value.length - 1) return null;

  return { id: value.slice(0, dot), secret: value.slice(dot + 1) };
}

async function requireUser(req, _res, next) {
  const token = bearerToken(req.headers.authorization);

  if (!token) throw httpError(401, 'unauthorized');

  let uid;

  try {
    const decoded = await auth.verifyIdToken(token);

    uid = decoded.uid;
  } catch {
    throw httpError(401, 'unauthorized');
  }

  req.user = { uid };
  next();
}

async function requireDevice(req, _res, next) {
  const credential = parseDeviceCredential(req.headers.authorization);

  if (!credential || !DEVICE_ID_PATTERN.test(credential.id)) {
    throw httpError(401, 'unauthorized');
  }

  const secretHash = await deviceRepository.getSecretHash(credential.id);

  if (!secretHash || !safeEqual(sha256(credential.secret), secretHash)) {
    throw httpError(401, 'unauthorized');
  }

  req.device = { id: credential.id };
  next();
}

export const authMiddleware = {
  user: requireUser,
  device: requireDevice,
};
