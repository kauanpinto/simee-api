import { sha256 } from '../../shared/utils/crypto.util.js';
import { httpError } from '../../shared/utils/http-error.util.js';
import { pickSettings } from '../../shared/utils/settings.util.js';
import { isOnline, relayView } from '../../shared/utils/status.util.js';
import { pairingRepository } from '../pairing/pairing.repository.js';
import { deviceRepository } from './device.repository.js';
import { deviceSchema } from './device.schema.js';

function toView(id, device, now) {
  return {
    id,
    name: device.name ?? id,
    online: isOnline(device.lastSeenAt, now),
    lastSeenAt: device.lastSeenAt ?? null,
    relay: relayView(device.relay),
    settings: pickSettings(device.settings),
  };
}

async function findPairedDevice(code, now) {
  const pairing = await pairingRepository.get(sha256(code));

  if (!pairing || pairing.expiresAt <= now) {
    throw httpError(404, 'pairing_not_found');
  }

  const device = await deviceRepository.get(pairing.deviceId);

  if (!device) throw httpError(404, 'pairing_not_found');

  return { codeHash: sha256(code), deviceId: pairing.deviceId, device };
}

async function previewPairing(code, now) {
  const { device } = await findPairedDevice(code, now);

  if (device.ownerUid) throw httpError(409, 'already_claimed');

  return { name: device.name ?? null };
}

async function claim(uid, { code, name }, now) {
  const { codeHash, deviceId, device } = await findPairedDevice(code, now);

  const finalName = device.name ?? name;

  if (!finalName) {
    throw httpError(400, 'validation_error', {
      name: 'Informe um nome para o aparelho.',
    });
  }

  const claimed = await deviceRepository.claimOwner(deviceId, uid);

  if (!claimed) throw httpError(409, 'already_claimed');

  try {
    await deviceRepository.update(deviceId, {
      name: finalName,
      settings: pickSettings(device.settings),
    });
    await deviceRepository.applyUpdates({
      [`users/${uid}/devices/${deviceId}`]: true,
    });
  } catch (error) {
    await deviceRepository.update(deviceId, { ownerUid: null });
    throw error;
  }

  await pairingRepository.remove(codeHash);

  return toView(deviceId, await deviceRepository.get(deviceId), now);
}

async function list(uid, now) {
  const ids = await deviceRepository.listOwnedIds(uid);
  const records = await Promise.all(
    ids.map(async (id) => ({ id, device: await deviceRepository.get(id) })),
  );

  return records
    .filter((record) => record.device)
    .map((record) => toView(record.id, record.device, now));
}

async function getOne(id, now) {
  return toView(id, await deviceRepository.get(id), now);
}

async function patch(id, changes) {
  const device = await deviceRepository.get(id);
  const { name, ...settingsChanges } = changes;
  const merged = { ...pickSettings(device.settings), ...settingsChanges };

  if (merged.schedule.mode === 'always') {
    merged.alerts = { ...merged.alerts, absence: false, dark: false };
  }

  const updates = { settings: deviceSchema.settings.parse(merged) };

  if (name !== undefined) updates.name = name;

  await deviceRepository.update(id, updates);
}

async function setRelay(id, state, now) {
  await deviceRepository.update(id, {
    'relay/desired': state,
    'relay/requestedAt': now,
  });
}

async function remove(id, uid) {
  await deviceRepository.applyUpdates({
    [`devices/${id}/ownerUid`]: null,
    [`devices/${id}/relay`]: null,
    [`devices/${id}/sensors`]: null,
    [`devices/${id}/equipment`]: null,
    [`devices/${id}/energyState`]: null,
    [`devices/${id}/lastSeenAt`]: null,
    [`energy/${id}`]: null,
    [`alerts/${id}`]: null,
    [`users/${uid}/devices/${id}`]: null,
  });
}

export const deviceService = {
  previewPairing,
  claim,
  list,
  getOne,
  patch,
  setRelay,
  remove,
};
