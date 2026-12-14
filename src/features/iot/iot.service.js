import { MAX_CURRENT_A, POLL_SEC, VOLTAGE_V } from '../../config/rules.js';
import { nextEquipment } from '../../shared/utils/status.util.js';
import { alertsService } from '../alerts/alerts.service.js';
import { deviceRepository } from '../device/device.repository.js';
import { energyRepository } from '../energy/energy.repository.js';

const HOUR_MS = 3_600_000;

function energyDeltaWh(state, input, now) {
  if (!state || state.bootId !== input.bootId) return 0;

  const diff = input.totalWh - state.totalWh;
  const maxWh = MAX_CURRENT_A * VOLTAGE_V * ((now - state.at) / HOUR_MS);

  return diff > 0 && diff <= maxWh ? diff : 0;
}

async function getCommand(deviceId, now) {
  const device = await deviceRepository.get(deviceId);

  await deviceRepository.update(deviceId, { lastSeenAt: now });

  const claimed = Boolean(device.ownerUid);

  return {
    claimed,
    relay: claimed && Boolean(device.relay?.desired),
    pollSec: POLL_SEC,
  };
}

async function telemetry(deviceId, input, now) {
  const device = await deviceRepository.get(deviceId);
  const claimed = Boolean(device.ownerUid);
  const base = `devices/${deviceId}`;
  const sensors = {
    currentA: input.currentA,
    lightRaw: input.lightRaw,
    presence: input.presence,
    updatedAt: now,
  };
  const equipment = nextEquipment(device.equipment, input.currentA);

  const updates = {
    [`${base}/lastSeenAt`]: now,
    [`${base}/sensors`]: sensors,
    [`${base}/equipment`]: equipment,
  };

  if (input.relayState !== undefined) {
    updates[`${base}/relay/confirmed`] = input.relayState;
  }

  if (claimed) {
    updates[`${base}/energyState`] = {
      bootId: input.bootId,
      totalWh: input.totalWh,
      at: now,
    };
  }

  await deviceRepository.applyUpdates(updates);

  if (claimed) {
    const wh = energyDeltaWh(device.energyState, input, now);

    if (wh > 0) await energyRepository.addWh(deviceId, now, wh);
  }

  await alertsService
    .evaluateDevice(deviceId, { ...device, lastSeenAt: now, sensors, equipment }, now)
    .catch((error) => console.error(error));

  return {
    claimed,
    relay: claimed && Boolean(device.relay?.desired),
  };
}

export const iotService = { getCommand, telemetry };
