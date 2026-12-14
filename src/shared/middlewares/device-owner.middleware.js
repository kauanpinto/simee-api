import { DEVICE_ID_PATTERN } from '../../config/rules.js';
import { deviceRepository } from '../../features/device/device.repository.js';
import { httpError } from '../utils/http-error.util.js';

async function checkOwner(req, _res, next) {
  const { id } = req.params;
  const ownerUid = DEVICE_ID_PATTERN.test(id) ? await deviceRepository.getOwnerUid(id) : null;

  if (!ownerUid || ownerUid !== req.user.uid) {
    throw httpError(404, 'not_found');
  }

  next();
}

export const deviceOwnerMiddleware = {
  check: checkOwner,
};
