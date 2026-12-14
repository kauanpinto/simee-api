import { env } from '../../config/env.js';
import { pickSettings } from '../../shared/utils/settings.util.js';
import { isOnline } from '../../shared/utils/status.util.js';
import { localParts } from '../../shared/utils/time.util.js';
import { deviceRepository } from '../device/device.repository.js';
import { energyRepository } from '../energy/energy.repository.js';
import { pushService } from '../push/push.service.js';
import { alertsRepository } from './alerts.repository.js';
import { ALERT_MESSAGES, evaluateAlerts } from './alerts.rules.js';

const MINUTE_MS = 60_000;

async function notify(deviceId, rule, ownerUid, now) {
  const claimed = await alertsRepository.markNotified(deviceId, rule, now);

  if (!claimed) return;

  try {
    await pushService.sendToUser(ownerUid, {
      title: 'SICE - Alerta',
      body: ALERT_MESSAGES[rule],
      link: env.DASHBOARD_URL,
    });
  } catch (error) {
    await alertsRepository.clearNotified(deviceId, rule);
    console.error(error);
  }
}

async function evaluateDevice(deviceId, device, now) {
  if (!device?.ownerUid) return;

  const settings = pickSettings(device.settings);
  const { day } = localParts(now);
  const hourly = await energyRepository.getHourlyWh(deviceId, day);
  const todayWh = Object.values(hourly).reduce((sum, wh) => sum + wh, 0);
  const online = isOnline(device.lastSeenAt, now);
  const sensors = device.sensors ?? { currentA: 0, lightRaw: 0, presence: false };
  const equipment = online ? (device.equipment ?? 'off') : 'unknown';

  const active = evaluateAlerts({
    settings,
    sensors,
    equipment,
    online,
    todayKwh: todayWh / 1000,
    now,
  });

  const episodes = await alertsRepository.list(deviceId);

  await Promise.all(
    Object.keys(episodes)
      .filter((rule) => !active.includes(rule))
      .map((rule) => alertsRepository.remove(deviceId, rule)),
  );

  for (const rule of active) {
    const episode = await alertsRepository.open(deviceId, rule, now);
    const graceMs = settings.graceMinutes * MINUTE_MS;

    if (!episode.notifiedAt && now - episode.since >= graceMs) {
      await notify(deviceId, rule, device.ownerUid, now);
    }
  }
}

async function sweep(now) {
  const devices = await deviceRepository.listAll();

  await Promise.all(
    Object.entries(devices).map(([id, device]) =>
      evaluateDevice(id, device, now).catch((error) => console.error(error)),
    ),
  );
}

export const alertsService = { evaluateDevice, sweep };
