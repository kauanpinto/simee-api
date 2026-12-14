import { PAIRING_TTL_MS } from '../../config/rules.js';
import { sha256 } from '../../shared/utils/crypto.util.js';
import { httpError } from '../../shared/utils/http-error.util.js';
import { deviceRepository } from '../device/device.repository.js';
import { pairingRepository } from './pairing.repository.js';

async function create(deviceId, code, now) {
  const device = await deviceRepository.get(deviceId);

  if (device?.ownerUid) throw httpError(409, 'already_claimed');

  await pairingRepository.save(sha256(code), {
    deviceId,
    expiresAt: now + PAIRING_TTL_MS,
  });
}

export const pairingService = { create };
